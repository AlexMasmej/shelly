<h1 align="center">Meet Shelly</h1>
<p align="center">A little hermit crab hopping from website to website.<br><strong>She stays for 24 hours and wears your favicon as her shell.</strong></p>

<p align="center">
  <img src="./visits.png" width="720" alt="Shelly starts with a yellow spiral. At her first stop she wears a purple star, then a pink heart at her next stop.">
</p>

<p align="center">
  <a href="https://github.com/AlexMasmej/shelly/archive/refs/heads/main.zip"><strong>Download the adoption kit ↓</strong></a>
  &nbsp; · &nbsp;
  <a href="./shelly.png">Full-size icon</a>
  &nbsp; · &nbsp;
  <a href="./shelly.js">Read the script</a>
</p>

## Give her a home

1. **Unzip the kit** and open `adopt.html` in your browser. Try a favicon, choose a local arrival time and copy the embed.
2. **Host two files** at the root of your site, `shelly.js` and `shelly-256.png`. On many frameworks they go in `public/` together.
3. **Paste the embed** before `</body>` and deploy. Shelly appears in the bottom right and leaves 24 hours after your chosen start time.
4. **Quote tweet the launch** with your URL and a screenshot of Shelly in her new shell. Tag the site you’d like her to visit next.

You can also give this to your coding agent.

> Adopt Shelly from https://github.com/AlexMasmej/shelly. Review the script, copy shelly.js and shelly-256.png into our public assets, and load it once in the site layout. Set data-start to a fixed UTC timestamp for the start of our visit. Verify she wears our favicon and leaves after 24 hours.

## How it works

The same clock applies to everyone. The embed stores one fixed start time in the HTML, so a reload never restarts the visit. Each host chooses its own time. There’s no central booking system.

```html
<!-- Replace the placeholder with the UTC time from adopt.html -->
<script defer src="/shelly.js" data-start="YYYY-MM-DDTHH:mm:ss.sssZ"></script>
```

- **Change corners** by adding `data-side="left"`.
- **Pick a specific icon** with `data-icon="/logo.png"`. Shelly normally looks for a local favicon declared on your page, then tries `/favicon.ico` if none is declared. If the selected image fails to load, she keeps her golden spiral. Your browser tab stays untouched.
- **Remove her early** by deleting the script tag. Once the visit ends, you can remove the tag and both files.
- **Check the preview** by opening the unzipped kit’s `adopt.html`. The large portrait previews your chosen image. The little crab in the corner is running the real widget with the demo page’s star favicon.

The widget uses plain JavaScript with no dependencies, tracking, cookies or remote updates. It loads the crab next to the script and uses a same-origin or inline favicon. Clicking Shelly opens this repository so the next host can adopt her.

<p align="center">Made by <a href="https://github.com/AlexMasmej">Alex Masmej</a></p>
