<h1 align="center">Geinel Niño A. Dungao</h1>

<hr>

<p align="center">
  A personal portfolio for robotics, full-stack, IoT, cloud, and creative technology work.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-1A1916?style=flat-square&amp;labelColor=555555" alt="MIT License" height="20"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/Node.js-20%2B-1A1916?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white&amp;labelColor=555555" alt="Node.js 20 or later" height="20"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/Express-4-1A1916?style=flat-square&amp;logo=express&amp;logoColor=white&amp;labelColor=555555" alt="Express 4" height="20"></a>
</p>

<p align="center">
  <a href="https://geinel-dungao.me/">Live portfolio</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#getting-started">Run locally</a>
</p>

<p align="center">
  <a href="https://geinel-dungao.me/"><img src="public/assets/social/website_thumbnail.png" alt="Preview of Geinel Dungao’s portfolio" width="800"></a>
</p>

I'm Geinel, a Robotics Software Engineer at Cornersteel Systems Corporation, CTO of Seekers Guild, full-stack developer at iSkolar, and an IT student at Mapúa University. This site collects the projects I've built and the teams I've worked with, from robotics and RFID hardware to web platforms, hackathon builds, and creative work.

## Features

- **Technical experience and projects** — Robotics, full-stack web, IoT, cloud, and cybersecurity work, with project details and galleries.
- **Leadership and community work** — Contributions to AWS Cloud Club PUP, GDG PUP, AWSUG e:Novators Philippines, PUP Microsoft Student Community, and the Taguig Robotics Team.
- **Achievements and education** — Awards by year, certifications (including two Claude certifications from Anthropic), academic background, and a photo record of events and builds.
- **Curriculum vitae** — Read the CV on the site or download it as a PDF.
- **Light and dark modes** — Switch themes using the site controls. Your choice is saved in the browser.
- **Search and AI discoverability** — Structured profile data, a sitemap, and an [`llms.txt`](public/llms.txt) profile so search engines and AI assistants can read the portfolio.

## Screenshots

Select a preview to see the full image. More project details are available in the [live portfolio](https://geinel-dungao.me/#projects).

| SENTINEL | SaloMed |
| --- | --- |
| [<img src="public/assets/projects/sentinel/SENTINEL1.webp" alt="SENTINEL RFID access control dashboard" width="400">](public/assets/projects/sentinel/SENTINEL1.webp) | [<img src="public/assets/projects/salomed/SALOMED1.webp" alt="SaloMed healthcare savings interface" width="400">](public/assets/projects/salomed/SALOMED1.webp) |
| RFID door access with real-time monitoring and attendance tracking. | Healthcare savings and remittances for families and overseas Filipino workers. |
| **AWS Build Over Nights** | **SurroundSense** |
| [<img src="public/assets/projects/build_over.webp" alt="AWS Build Over Nights hackathon website" width="400">](public/assets/projects/build_over.webp) | [<img src="public/assets/projects/surroundsense/SURROUNDSENSE2D.webp" alt="SurroundSense two-dimensional LiDAR map" width="400">](public/assets/projects/surroundsense/SURROUNDSENSE2D.webp) |
| Hackathon website for registration, schedules, and participant resources. | Arduino and Python application for live LiDAR mapping and object detection. |

## Getting started

| Option | Use it to | Requirements |
| --- | --- | --- |
| [Live portfolio](https://geinel-dungao.me/) | Browse projects and view the CV | A web browser |
| [Run from source](#run-from-source) | Work on the site locally | Node.js 20 or later |
| [Deploy to Google Cloud Run](#deploy-to-google-cloud-run) | Deploy a hosted copy | Google Cloud project and Cloud Shell access |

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
| `npm run assets:thumbs` | Generate 480px and 960px thumbnails for grid and card images (run after adding photos) |

| Path | What it contains |
| --- | --- |
| [`server.js`](server.js) | Express server, page configuration, and asset routes |
| [`public/index.html`](public/index.html) | Portfolio content and page structure |
| [`public/styles.css`](public/styles.css) | Layout, typography, and themes |
| [`public/main.js`](public/main.js) | Project data and browser interactions |
| [`public/llms.txt`](public/llms.txt) | Plain-text profile for AI assistants |
| [`public/robots.txt`](public/robots.txt), [`public/sitemap.xml`](public/sitemap.xml) | Crawler rules and sitemap |
| [`public/assets/`](public/assets/) | Project images, photos, favicons, and CV files |
| [`scripts/`](scripts/) | Image conversion and favicon tools |
| [`Dockerfile`](Dockerfile) | Container image definition |

## Contact

- [Email](mailto:geineldungao012@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/geineldungao/)
- [GitHub](https://github.com/wolfsenberg)

## License

[MIT](LICENSE)
