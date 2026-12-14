<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F172A,100:60A5FA&height=230&section=header&text=Mr.%20GYM%20%F0%9F%92%AA&fontSize=76&fontColor=FFFFFF&fontAlignY=36&desc=A%20workout%20generator%20built%20with%20React%20%2B%20Tailwind&descSize=20&descAlignY=58&animation=fadeIn" width="100%" alt="Mr. GYM banner" />

<a href="https://nasrm.github.io/reactjs-gym/"><img src="https://readme-typing-svg.demolab.com?font=Poppins&weight=700&size=24&duration=2400&pause=800&color=60A5FA&center=true&vCenter=true&width=640&lines=01+%E2%80%94+Pick+your+poison+%F0%9F%A7%AA;02+%E2%80%94+Lock+on+targets+%F0%9F%8E%AF;03+%E2%80%94+Become+Juggernaut+%F0%9F%8F%86" alt="Typing intro" /></a>

<p>
  <a href="https://nasrm.github.io/reactjs-gym/"><img src="https://img.shields.io/badge/%F0%9F%9A%80%20Live%20demo-Get%20ripped-60A5FA?style=for-the-badge&labelColor=0F172A" alt="Live demo" /></a>
</p>
<p>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Exercises-118-60A5FA?style=flat-square" alt="118 exercises" />
  <a href="https://github.com/nasrm/reactjs-gym/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/nasrm/reactjs-gym/deploy.yml?style=flat-square&logo=githubactions&logoColor=white&label=deploy" alt="Deploy status" /></a>
  <img src="https://img.shields.io/github/last-commit/nasrm/reactjs-gym?style=flat-square&color=60A5FA" alt="Last commit" />
</p>

</div>

<a href="https://nasrm.github.io/reactjs-gym/"><img src=".github/preview.jpg" alt="Mr. GYM landing page" width="100%" /></a>

## 💪 About

**Mr. GYM** builds you a workout in three clicks. Choose a training split, choose the muscles you want to hit and choose your goal, and it generates a full session from a library of **118 exercises**, complete with reps, rest times and tempo.

## ⚡ How it works

| Step | Choose | Options |
|:-:|---|---|
| **01** 🧪 | **Pick your poison** (split) | Individual · Bro split · Bodybuilder split · Upper / lower |
| **02** 🎯 | **Lock on targets** (muscles) | Biceps, triceps, chest, back, shoulders, quads, hamstrings, glutes, calves, abs |
| **03** 🏆 | **Become Juggernaut** (goal) | Strength & power · Growth & hypertrophy · Cardiovascular endurance |

Hit **Generate Workout** and you get:

- 🏋️ A mix of **compound** and **accessory** exercises, balanced for your goal
- 🔢 **Reps, rest and tempo** for each exercise, based on the goal's rep range
- 📝 A short **description** of how to do each movement
- ✅ A **sets completed** counter you tap as you train (0 to 5)

## 🛠️ Built with

<p align="left">
  <img src="https://skillicons.dev/icons?i=react,tailwind,vite,js,githubactions" alt="React, Tailwind CSS, Vite, JavaScript, GitHub Actions" />
</p>

## 🚀 Getting started

You need [Node.js](https://nodejs.org/) (LTS).

```bash
git clone https://github.com/nasrm/reactjs-gym.git
cd reactjs-gym
npm install
npm run dev
```

Then open **http://localhost:5173/reactjs-gym/**.

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint with ESLint |

## ☁️ Deployment

Every push to `main` runs [a GitHub Actions workflow](.github/workflows/deploy.yml) that builds the app with Vite and publishes it to **GitHub Pages**.

## 📁 Project structure

```text
reactjs-gym/
├── .github/workflows/deploy.yml   # build + deploy to GitHub Pages
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── App.jsx                    # state for split, muscles and goal
    ├── components/
    │   ├── Hero.jsx
    │   ├── Generator.jsx          # the three steps
    │   ├── Workout.jsx
    │   ├── ExerciseCard.jsx       # reps, rest, tempo, set counter
    │   ├── SectionWrapper.jsx
    │   └── Button.jsx
    └── utils/
        ├── swoldier.js            # exercise library, splits and goal schemes
        └── functions.js           # workout generator
```

## 👤 Author

**Mostafa Nasr**

[![GitHub](https://img.shields.io/badge/GitHub-nasrm-181717?style=for-the-badge&logo=github)](https://github.com/nasrm)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Mostafa%20Nasr-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mostafa-nasr)

<div align="center">

🏋️ No excuses. Star the repo and go train!

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:60A5FA,100:0F172A&height=120&section=footer" width="100%" alt="" />

</div>
