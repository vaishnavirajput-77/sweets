/* ================================================
   MITHĀĪ MAISON — Background Music Engine
   Synthetic Indian Folk Instrumental Loop
   Using Web Audio API
   ================================================ */

(function () {
    'use strict';

    const toggleBtn = document.getElementById('music-toggle');
    const musicIcon = document.getElementById('music-icon');
    const musicLabel = document.getElementById('music-label');

    let audioCtx = null;
    let isPlaying = false;
    let masterGain = null;
    let loopInterval = null;

    // ---- Indian scale (Raga Khamaj — sweet, festive feel) ----
    // Notes in Hz: Sa Re Ga Ma Pa Dha ni Sa'
    const SCALE = {
        Sa:  261.63,  // C4
        Re:  293.66,  // D4
        Ga:  329.63,  // E4
        Ma:  349.23,  // F4
        Pa:  392.00,  // G4
        Dha: 440.00,  // A4
        ni:  466.16,  // Bb4 (komal ni for Khamaj)
        SA:  523.25,  // C5
        RE:  587.33,  // D5
        re:  277.18,  // C#4
        dha: 415.30,  // Ab4
    };

    // ---- Flute melody pattern (sweet, festive, looping 16 seconds) ----
    const flutePattern = [
        // bar 1 — ascending
        { note: 'Pa',  start: 0.0,  dur: 0.5 },
        { note: 'Dha', start: 0.5,  dur: 0.5 },
        { note: 'ni',  start: 1.0,  dur: 0.5 },
        { note: 'SA',  start: 1.5,  dur: 0.8 },
        // bar 2 — descending playful
        { note: 'RE',  start: 2.5,  dur: 0.4 },
        { note: 'SA',  start: 2.9,  dur: 0.4 },
        { note: 'ni',  start: 3.3,  dur: 0.5 },
        { note: 'Dha', start: 3.8,  dur: 0.7 },
        // bar 3 — middle play
        { note: 'Pa',  start: 4.8,  dur: 0.5 },
        { note: 'Ma',  start: 5.3,  dur: 0.4 },
        { note: 'Ga',  start: 5.7,  dur: 0.5 },
        { note: 'Ma',  start: 6.2,  dur: 0.4 },
        { note: 'Pa',  start: 6.6,  dur: 0.8 },
        // bar 4 — resolve
        { note: 'Dha', start: 7.6,  dur: 0.4 },
        { note: 'Pa',  start: 8.0,  dur: 0.5 },
        { note: 'Ma',  start: 8.5,  dur: 0.4 },
        { note: 'Ga',  start: 8.9,  dur: 0.5 },
        { note: 'Re',  start: 9.4,  dur: 0.6 },
        { note: 'Sa',  start: 10.0, dur: 1.0 },
        // bar 5 — ornamented ascent
        { note: 'Re',  start: 11.2, dur: 0.3 },
        { note: 'Ga',  start: 11.5, dur: 0.3 },
        { note: 'Ma',  start: 11.8, dur: 0.4 },
        { note: 'Pa',  start: 12.2, dur: 0.6 },
        { note: 'Dha', start: 12.8, dur: 0.5 },
        { note: 'ni',  start: 13.3, dur: 0.4 },
        { note: 'SA',  start: 13.7, dur: 0.8 },
        // bar 6 — gentle close  
        { note: 'ni',  start: 14.7, dur: 0.3 },
        { note: 'Dha', start: 15.0, dur: 0.4 },
        { note: 'Pa',  start: 15.4, dur: 0.6 },
    ];

    // ---- Drone notes (tanpura-like) ----
    const droneNotes = ['Sa', 'Pa'];

    // ---- Dholak pattern (rhythmic emphasis) ----
    const dholakPattern = [
        { time: 0.0,  type: 'dha',  vol: 0.6 },
        { time: 0.75, type: 'ti',   vol: 0.3 },
        { time: 1.0,  type: 'dha',  vol: 0.5 },
        { time: 1.5,  type: 'ti',   vol: 0.25 },
        { time: 2.0,  type: 'dhin', vol: 0.55 },
        { time: 2.5,  type: 'ti',   vol: 0.3 },
        { time: 3.0,  type: 'dha',  vol: 0.6 },
        { time: 3.5,  type: 'ti',   vol: 0.2 },
    ];

    const LOOP_DURATION = 16; // seconds

    // ---- Create Flute-like tone (sine + harmonics with vibrato) ----
    function playFlute(freq, startTime, duration, vol = 0.12) {
        // Main oscillator (sine — pure flute tone)
        const osc = audioCtx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);

        // Gentle vibrato
        const vibrato = audioCtx.createOscillator();
        const vibratoGain = audioCtx.createGain();
        vibrato.frequency.setValueAtTime(5.5, startTime); // vibrato speed
        vibratoGain.gain.setValueAtTime(2.5, startTime);   // vibrato depth (Hz)
        vibrato.connect(vibratoGain);
        vibratoGain.connect(osc.frequency);
        vibrato.start(startTime);
        vibrato.stop(startTime + duration + 0.2);

        // Second harmonic for richness
        const osc2 = audioCtx.createOscillator();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, startTime);
        const harmGain = audioCtx.createGain();
        harmGain.gain.setValueAtTime(vol * 0.15, startTime);

        // Envelope
        const env = audioCtx.createGain();
        env.gain.setValueAtTime(0, startTime);
        env.gain.linearRampToValueAtTime(vol, startTime + 0.08); // attack
        env.gain.setValueAtTime(vol, startTime + duration * 0.7);
        env.gain.linearRampToValueAtTime(0, startTime + duration); // release

        const env2 = audioCtx.createGain();
        env2.gain.setValueAtTime(0, startTime);
        env2.gain.linearRampToValueAtTime(vol * 0.15, startTime + 0.08);
        env2.gain.linearRampToValueAtTime(0, startTime + duration);

        osc.connect(env);
        osc2.connect(env2);
        env.connect(masterGain);
        env2.connect(masterGain);

        osc.start(startTime);
        osc.stop(startTime + duration + 0.1);
        osc2.start(startTime);
        osc2.stop(startTime + duration + 0.1);
    }

    // ---- Create Drone (tanpura-like hum) ----
    function playDrone(baseTime) {
        droneNotes.forEach((noteName) => {
            const freq = SCALE[noteName];
            const osc = audioCtx.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq / 2, baseTime); // one octave lower

            const osc2 = audioCtx.createOscillator();
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(freq / 2 + 0.5, baseTime); // slight detuning

            const gain = audioCtx.createGain();
            gain.gain.setValueAtTime(0, baseTime);
            gain.gain.linearRampToValueAtTime(0.035, baseTime + 1);
            gain.gain.setValueAtTime(0.035, baseTime + LOOP_DURATION - 1.5);
            gain.gain.linearRampToValueAtTime(0, baseTime + LOOP_DURATION);

            osc.connect(gain);
            osc2.connect(gain);
            gain.connect(masterGain);

            osc.start(baseTime);
            osc.stop(baseTime + LOOP_DURATION + 0.5);
            osc2.start(baseTime);
            osc2.stop(baseTime + LOOP_DURATION + 0.5);
        });
    }

    // ---- Dholak percussion (noise-based) ----
    function playDholak(type, startTime, vol) {
        const bufferSize = audioCtx.sampleRate * 0.12;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);

        // Fill with filtered noise
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 3);
        }

        const source = audioCtx.createBufferSource();
        source.buffer = buffer;

        // Filter for different drum sounds
        const filter = audioCtx.createBiquadFilter();
        if (type === 'dha' || type === 'dhin') {
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(200, startTime);
            filter.Q.setValueAtTime(5, startTime);
        } else {
            filter.type = 'highpass';
            filter.frequency.setValueAtTime(800, startTime);
            filter.Q.setValueAtTime(2, startTime);
        }

        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(vol * 0.12, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.15);

        source.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);

        source.start(startTime);
        source.stop(startTime + 0.2);
    }

    // ---- Ghungroo shimmer (high-frequency sparkle) ----
    function playGhungroo(startTime) {
        const freq = 2000 + Math.random() * 2000;
        const osc = audioCtx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);

        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.02, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.08);

        osc.connect(gain);
        gain.connect(masterGain);

        osc.start(startTime);
        osc.stop(startTime + 0.1);
    }

    // ---- Schedule one full loop ----
    function scheduleLoop(baseTime) {
        // 1. Drone
        playDrone(baseTime);

        // 2. Flute melody
        flutePattern.forEach(({ note, start, dur }) => {
            playFlute(SCALE[note], baseTime + start, dur);
        });

        // 3. Dholak — repeat the 4-beat pattern 4 times across 16s
        for (let rep = 0; rep < 4; rep++) {
            const repOffset = rep * 4;
            dholakPattern.forEach(({ time, type, vol }) => {
                playDholak(type, baseTime + repOffset + time, vol);
            });
        }

        // 4. Occasional ghungroo shimmer
        for (let t = 0; t < LOOP_DURATION; t += 2) {
            if (Math.random() > 0.4) {
                playGhungroo(baseTime + t + Math.random() * 0.5);
            }
        }
    }

    // ---- Init Audio Context ----
    function initAudio() {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();

        masterGain = audioCtx.createGain();
        masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
        masterGain.connect(audioCtx.destination);

        // Soft fade in
        masterGain.gain.linearRampToValueAtTime(0.6, audioCtx.currentTime + 1.5);
    }

    // ---- Start looping ----
    function startMusic() {
        if (!audioCtx) initAudio();

        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.setValueAtTime(masterGain.gain.value, audioCtx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.6, audioCtx.currentTime + 1);

        // Schedule first loop immediately
        let nextLoopTime = audioCtx.currentTime + 0.1;
        scheduleLoop(nextLoopTime);

        // Schedule subsequent loops
        loopInterval = setInterval(() => {
            if (!isPlaying) return;
            nextLoopTime += LOOP_DURATION;
            scheduleLoop(nextLoopTime);
        }, (LOOP_DURATION - 0.5) * 1000); // schedule slightly early for seamless looping

        isPlaying = true;
    }

    // ---- Stop music ----
    function stopMusic() {
        if (!audioCtx) return;

        // Fade out
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.setValueAtTime(masterGain.gain.value, audioCtx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.8);

        clearInterval(loopInterval);
        loopInterval = null;

        // Suspend after fade out
        setTimeout(() => {
            if (!isPlaying && audioCtx.state === 'running') {
                audioCtx.suspend();
            }
        }, 1000);

        isPlaying = false;
    }

    // ---- Toggle handler ----
    function toggleMusic() {
        if (isPlaying) {
            stopMusic();
            toggleBtn.classList.remove('playing');
            musicIcon.textContent = '🔇';
            musicLabel.textContent = 'Play Music';
        } else {
            startMusic();
            toggleBtn.classList.add('playing');
            musicIcon.textContent = '🔊';
            musicLabel.textContent = 'Playing';
        }
    }

    // ---- Bind event ----
    if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleMusic);
    }

})();
