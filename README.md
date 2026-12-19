<h1 align="center">Geinel Niño A. Dungao</h1>

<hr>

<p align="center">
  A personal portfolio for web, IoT, community, and creative technology work.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-1A1916?style=flat-square&amp;labelColor=555555" alt="MIT License" height="20"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/Node.js-20%2B-1A1916?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white&amp;labelColor=555555" alt="Node.js 20 or later" height="20"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/Express-4-1A1916?style=flat-square&amp;logo=express&amp;logoColor=white&amp;labelColor=555555" alt="Express 4" height="20"></a>
</p>

<p align="center">
  <a href="https://geinel-dungao.me/">Visit the portfolio</a>
</p>

I'm Geinel, an Information Technology student at the Polytechnic University of the Philippines. I use this site to document what I build, where I contribute, and how my work has evolved across software, hardware, and multimedia.

## Features

- **Technical experience and projects** — Web, IoT, cloud, and cybersecurity work, with project details and galleries.
- **Leadership and community work** — Contributions to AWS Cloud Club PUP, GDG PUP, AWSUG e:Novators Philippines, and Seekers Guild.
- **Achievements and education** — Awards by year, certifications, academic background, and a photo record of events and builds.
- **Curriculum vitae** — Read the CV on the site or download it as a PDF.
- **Light and dark modes** — Switch themes using the site controls. Your choice is saved in the browser.

## Screenshots

[<img src="public/assets/social/website_thumbnail.png" alt="Preview of Geinel Dungao’s portfolio" width="800">](public/assets/social/website_thumbnail.png)

## Getting started

### Run from source

Install Node.js 20 or later, then run these commands from the repository:

```sh
npm ci
npm run dev
```

Open [http://localhost:3005](http://localhost:3005). If PowerShell blocks the `npm` script, use `npm.cmd` in both commands. To use another port, set `PORT` before starting the server.

### Deploy to Google Cloud Run

The [Cloud Shell deploy script](deploy-cloudshell.sh) uploads media to Cloud Storage, builds the container with Cloud Build, and deploys it to Cloud Run. Run it from Google Cloud Shell with your project ID:

```sh
bash deploy-cloudshell.sh --project PROJECT_ID
```

## Development

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local Express server |
| `npm run check` | Check the syntax of `server.js` |
| `npm run assets:webp` | Convert portfolio images to WebP |
| `npm run assets:favicons` | Generate favicons |

| Path | What it contains |
| --- | --- |
| [`server.js`](server.js) | Express server, page configuration, and asset routes |
| [`public/index.html`](public/index.html) | Portfolio content and page structure |
| [`public/styles.css`](public/styles.css) | Layout, typography, and themes |
| [`public/main.js`](public/main.js) | Project data and browser interactions |
| [`public/assets/`](public/assets/) | Project images, photos, favicons, and CV files |
| [`scripts/`](scripts/) | Image conversion and favicon tools |
| [`Dockerfile`](Dockerfile) | Container image definition |

## Contact

- [Email](mailto:geineldungao012@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/geineldungao/)
- [GitHub](https://github.com/wolfsenberg)

## License

[MIT](LICENSE)
