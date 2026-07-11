(() => {
  "use strict";

  const app = document.getElementById("app");
  const intro = document.getElementById("intro");
  const journey = document.getElementById("journey");
  const arrival = document.getElementById("arrival");
  const boardButton = document.getElementById("boardButton");
  const replayButton = document.getElementById("replayButton");
  const skipButton = document.getElementById("skipButton");
  const soundToggle = document.getElementById("soundToggle");
  const soundLabel = document.getElementById("soundLabel");
  const sceneVideo = document.getElementById("sceneVideo");
  const scenePoster = document.getElementById("scenePoster");
  const storyCount = document.getElementById("storyCount");
  const storyTitle = document.getElementById("storyTitle");
  const storyText = document.getElementById("storyText");
  const storyGerman = document.getElementById("storyGerman");
  const stationSign = document.getElementById("stationSign");
  const timelineStops = [...document.querySelectorAll(".timeline__stop")];
  const timelineTracks = [...document.querySelectorAll(".timeline__track")];
  const rain = document.getElementById("rain");
  const townLights = document.getElementById("townLights");

  const STEP_DURATION = 11000;
  const FINAL_DURATION = 6500;

  const scenes = [
    {
      title: "相遇",
      text: "我没有提前计划遇见你，但从那以后，方向开始改变。",
      de: "Ich hatte nicht geplant, dir zu begegnen. Seitdem änderte sich die Richtung.",
      sign: "Begegnung",
      video: "assets/videos/train-departure.mp4",
      poster: "assets/images/night-train-cover.webp"
    },
    {
      title: "决定",
      text: "世界很大，未来也不确定，但我已经决定和谁一起走。",
      de: "Die Welt ist groß und die Zukunft ungewiss. Doch ich weiß, mit wem ich weitergehen möchte.",
      sign: "Gemeinsam",
      video: "assets/videos/german-night-forest.mp4",
      poster: "assets/images/train-window-frame.webp"
    },
    {
      title: "德国",
      text: "这里不是终点，是我们共同生活开始的地方。",
      de: "Deutschland ist nicht das Ende. Hier beginnt unser gemeinsames Leben.",
      sign: "Deutschland",
      video: "assets/videos/german-town-lights.mp4",
      poster: "assets/images/station-sign-germany.webp"
    }
  ];

  const finalScene = {
    title: "抵达",
    text: "欢迎来到我们的下一站。",
    de: "Willkommen an unserer nächsten Station.",
    sign: "Ankunft",
    video: "assets/videos/final-arrival.mp4",
    poster: "assets/images/final-station.webp"
  };

  let currentStep = -1;
  let journeyTimer = null;
  let finalTimer = null;
  let soundEnabled = false;
  let audioContext = null;
  let masterGain = null;
  let trainOscillators = [];
  let videoToken = 0;

  function createRain() {
    const fragment = document.createDocumentFragment();
    const count = window.innerWidth < 700 ? 28 : 54;

    for (let i = 0; i < count; i += 1) {
      const drop = document.createElement("span");
      drop.style.left = `${Math.random() * 110 - 5}%`;
      drop.style.height = `${24 + Math.random() * 54}px`;
      drop.style.opacity = `${0.12 + Math.random() * 0.45}`;
      drop.style.animationDuration = `${0.8 + Math.random() * 1.8}s`;
      drop.style.animationDelay = `${-Math.random() * 2.6}s`;
      fragment.appendChild(drop);
    }

    rain.replaceChildren(fragment);
  }

  function createTownLights() {
    townLights.style.filter = `blur(${window.innerWidth < 700 ? 0.4 : 0.7}px)`;
  }

  function clearTimers() {
    window.clearTimeout(journeyTimer);
    window.clearTimeout(finalTimer);
    journeyTimer = null;
    finalTimer = null;
  }

  function setAppStage(stage) {
    app.classList.add("is-transitioning");
    app.dataset.stage = stage;
    window.setTimeout(() => app.classList.remove("is-transitioning"), 1500);
  }

  function updateStory(scene, indexLabel) {
    storyCount.textContent = indexLabel;
    storyTitle.textContent = scene.title;
    storyText.textContent = scene.text;
    storyGerman.textContent = scene.de;
    stationSign.textContent = scene.sign;
    stationSign.classList.remove("is-visible");
    window.setTimeout(() => stationSign.classList.add("is-visible"), 900);
  }

  function updateTimeline(step) {
    timelineStops.forEach((stop, index) => {
      stop.classList.toggle("is-active", index === step);
      stop.classList.toggle("is-complete", index < step);
      stop.setAttribute("aria-current", index === step ? "step" : "false");
    });

    timelineTracks.forEach((track, index) => {
      track.classList.toggle("is-complete", index < step);
      const fill = track.querySelector("span");
      fill.style.transition = "none";
      fill.style.width = index < step ? "100%" : "0";
    });

    if (step >= 0 && step < timelineTracks.length) {
      const activeTrack = timelineTracks[step];
      const fill = activeTrack.querySelector("span");
      window.requestAnimationFrame(() => {
        fill.style.transition = `width ${STEP_DURATION}ms linear`;
        fill.style.width = "100%";
      });
    }
  }

  function setPoster(path) {
    scenePoster.classList.remove("is-ready");
    scenePoster.style.backgroundImage = `linear-gradient(rgba(5,7,9,.22), rgba(5,7,9,.38)), url("${path}")`;

    const image = new Image();
    image.onload = () => scenePoster.classList.add("is-ready");
    image.onerror = () => scenePoster.classList.remove("is-ready");
    image.src = path;
  }

  async function loadVideo(path) {
    const token = ++videoToken;
    sceneVideo.classList.remove("is-ready");
    sceneVideo.pause();
    sceneVideo.removeAttribute("src");
    sceneVideo.load();

    const ready = new Promise((resolve) => {
      const done = (success) => {
        sceneVideo.removeEventListener("canplay", onCanPlay);
        sceneVideo.removeEventListener("error", onError);
        resolve(success);
      };
      const onCanPlay = () => done(true);
      const onError = () => done(false);
      sceneVideo.addEventListener("canplay", onCanPlay, { once: true });
      sceneVideo.addEventListener("error", onError, { once: true });
      window.setTimeout(() => done(false), 3200);
    });

    sceneVideo.src = path;
    sceneVideo.loop = true;
    sceneVideo.load();

    const success = await ready;
    if (token !== videoToken || !success) return false;

    try {
      await sceneVideo.play();
      sceneVideo.classList.add("is-ready");
      return true;
    } catch {
      return false;
    }
  }

  function applyScene(scene, indexLabel) {
    updateStory(scene, indexLabel);
    setPoster(scene.poster);
    loadVideo(scene.video);
  }

  function goToStep(step, scheduleNext = true) {
    if (step < 0 || step >= scenes.length) return;

    clearTimers();
    currentStep = step;
    applyScene(scenes[step], `0${step + 1} / 03`);
    updateTimeline(step);

    if (scheduleNext) {
      journeyTimer = window.setTimeout(() => {
        if (step < scenes.length - 1) {
          goToStep(step + 1, true);
        } else {
          beginFinalApproach();
        }
      }, STEP_DURATION);
    }
  }

  function beginFinalApproach() {
    clearTimers();
    currentStep = scenes.length;
    updateStory(finalScene, "AN / DE");
    setPoster(finalScene.poster);
    loadVideo(finalScene.video);

    timelineStops.forEach((stop) => {
      stop.classList.remove("is-active");
      stop.classList.add("is-complete");
    });
    timelineTracks.forEach((track) => track.classList.add("is-complete"));

    finalTimer = window.setTimeout(showArrival, FINAL_DURATION);
  }

  function showArrival() {
    clearTimers();
    setAppStage("arrival");
    arrival.hidden = false;
    journey.setAttribute("aria-hidden", "true");
    skipButton.hidden = true;
    sceneVideo.pause();
    fadeAudio(0.025, 1.8);
  }

  function startJourney() {
    clearTimers();
    intro.setAttribute("aria-hidden", "true");
    journey.hidden = false;
    journey.removeAttribute("aria-hidden");
    arrival.hidden = true;
    skipButton.hidden = false;
    setAppStage("journey");

    if (soundEnabled) startTrainAudio();
    window.setTimeout(() => goToStep(0, true), 520);
  }

  function resetJourney() {
    clearTimers();
    currentStep = -1;
    ++videoToken;
    sceneVideo.pause();
    sceneVideo.removeAttribute("src");
    sceneVideo.classList.remove("is-ready");
    scenePoster.classList.remove("is-ready");
    arrival.hidden = true;
    journey.hidden = true;
    intro.removeAttribute("aria-hidden");
    skipButton.hidden = true;
    timelineStops.forEach((stop, index) => {
      stop.classList.toggle("is-active", index === 0);
      stop.classList.remove("is-complete");
    });
    timelineTracks.forEach((track) => {
      track.classList.remove("is-complete");
      const fill = track.querySelector("span");
      fill.style.transition = "none";
      fill.style.width = "0";
    });
    stopTrainAudio();
    setAppStage("intro");
  }

  function ensureAudioContext() {
    if (audioContext) return;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    audioContext = new AudioCtx();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(audioContext.destination);
  }

  function startTrainAudio() {
    ensureAudioContext();
    if (!audioContext || trainOscillators.length) return;

    if (audioContext.state === "suspended") audioContext.resume();

    const frequencies = [46, 58, 92];
    trainOscillators = frequencies.map((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const filter = audioContext.createBiquadFilter();

      oscillator.type = index === 2 ? "triangle" : "sine";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index * 3.5;
      filter.type = "lowpass";
      filter.frequency.value = index === 2 ? 230 : 150;
      gain.gain.value = index === 2 ? 0.012 : 0.018;

      oscillator.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      oscillator.start();

      return { oscillator, gain };
    });

    fadeAudio(0.48, 1.5);
  }

  function fadeAudio(value, seconds = 0.6) {
    if (!audioContext || !masterGain) return;
    const now = audioContext.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
    masterGain.gain.exponentialRampToValueAtTime(Math.max(value, 0.0001), now + seconds);
  }

  function stopTrainAudio() {
    if (!audioContext || !trainOscillators.length) return;
    fadeAudio(0.0001, 0.5);
    const oscillators = trainOscillators;
    trainOscillators = [];
    window.setTimeout(() => {
      oscillators.forEach(({ oscillator }) => {
        try { oscillator.stop(); } catch { /* already stopped */ }
      });
    }, 650);
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    soundToggle.setAttribute("aria-label", soundEnabled ? "关闭声音" : "打开声音");
    soundLabel.textContent = soundEnabled ? "声音开启" : "声音关闭";

    if (soundEnabled && app.dataset.stage === "journey") {
      startTrainAudio();
    } else if (!soundEnabled) {
      stopTrainAudio();
    }
  }

  boardButton.addEventListener("click", startJourney);
  replayButton.addEventListener("click", resetJourney);
  skipButton.addEventListener("click", showArrival);
  soundToggle.addEventListener("click", toggleSound);

  timelineStops.forEach((stop) => {
    stop.addEventListener("click", () => {
      if (app.dataset.stage !== "journey") return;
      goToStep(Number(stop.dataset.step), true);
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      sceneVideo.pause();
      fadeAudio(0.0001, 0.2);
    } else if (app.dataset.stage === "journey") {
      sceneVideo.play().catch(() => {});
      if (soundEnabled) fadeAudio(0.48, 0.8);
    }
  });

  window.addEventListener("resize", createTownLights, { passive: true });
  window.addEventListener("beforeunload", stopTrainAudio);

  createRain();
  createTownLights();
  setPoster("assets/images/night-train-cover.webp");
})();
