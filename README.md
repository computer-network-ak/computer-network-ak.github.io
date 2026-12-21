# Computer Networks

[Open the course](https://computer-network-ak.github.io/) · [Browse eight chapters](https://computer-network-ak.github.io/topics.html) · [Alakesh Kalita](https://alakesh-kalita.github.io/)

Work through 60 lessons and 183 animated steps. Each lesson has a live example, a concept question and an application question. The chapters also include 73 common questions, 32 lab problems, standards references and four runnable socket examples.

Try [Inside a Router](https://computer-network-ak.github.io/#/4-router/3). Predict whether two packets can leave in the same turn. Compare the shared and separate output settings, then check your prediction.

## Explore and practice

Open the [Playground](https://computer-network-ak.github.io/?playground) for eight hands-on experiments. Try [subnet boundaries](https://computer-network-ak.github.io/#/4-ipv4/3/lab) or [Wi-Fi contention](https://computer-network-ak.github.io/#/7-wifi/3/lab). Use the transcript button beside playback speed to read the sequence and jump to a stage.

Exercises offers one practice round per chapter. The progress panel lists unfinished lessons and questions to retry. The browser stores progress locally.

## Preview and publish

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and open [the local preview](http://127.0.0.1:8000/). Press Ctrl+C to stop.

GitHub Pages serves the static files from the root of `main` with `index.html` as the entry point. The published site needs no build step.

## Maintain the course

- Update tutorial explanations in `scripts/concept_foundations.py`, prompts in `scripts/visual_prompts.py` and questions in `scripts/lesson_checks.py`.
- Edit chapter introductions and examples in `scripts/reader_copy.py`. Edit the FAQs and references in `scripts/content_supplements.py` and technical notes in `scripts/layer_details.py`.
- Keep the deeper material and individual labs in their chapter HTML files. The renderer preserves those sections.
- Edit animation content in `diagrams.js`, `mechanisms.js`, `cutaways.js` and `studio.js`. The first lesson’s guided tour is in `tutorial.js`.

Regenerate and check the published files with Python 3.9+ and Node.js 20+.

```sh
python3 scripts/render_lessons.py
python3 scripts/render_supplements.py
python3 scripts/validate_site.py
node scripts/check_diagrams.mjs
node scripts/check_labs.mjs
```

Commit the generated pages and `lessons.js` with your edits. Update asset version query strings in the HTML and `app.js` when their dependencies change.

## Run the networking examples

Start a server in one terminal. Run its matching client in another.

```sh
python3 examples/tcp_server.py
python3 examples/tcp_client.py
```

For UDP, use `udp_server.py` and `udp_client.py`. These examples use loopback only. Restart the server before each run. Keep the source code shown in Chapter 2 synchronized with the downloadable files.
