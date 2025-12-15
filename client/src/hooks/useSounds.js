import { useRef, useEffect } from 'react';

// Create audio context for Web Audio API
const AudioContext = window.AudioContext || window.webkitAudioContext;

export const useSounds = () => {
    const audioContextRef = useRef(null);
    const tickIntervalRef = useRef(null);

    useEffect(() => {
        // Initialize audio context on user interaction
        audioContextRef.current = new AudioContext();
        
        return () => {
            if (tickIntervalRef.current) {
                clearTimeout(tickIntervalRef.current);
            }
            if (audioContextRef.current) {
                audioContextRef.current.close();
            }
        };
    }, []);

    // Play a short beep sound using Web Audio API
    const playBeep = (frequency = 800, duration = 0.1, volume = 0.3) => {
        if (!audioContextRef.current) {
            console.log('Audio context not initialized');
            return;
        }
        
        const ctx = audioContextRef.current;
        
        // Resume audio context if suspended (required for user interaction)
        if (ctx.state === 'suspended') {
            ctx.resume();
        }
        
        try {
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);

            oscillator.frequency.value = frequency;
            oscillator.type = 'sine';

            gainNode.gain.setValueAtTime(volume, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

            oscillator.start(ctx.currentTime);
            oscillator.stop(ctx.currentTime + duration);
        } catch (error) {
            console.error('Error playing beep:', error);
        }
    };

    // Tick-tock countdown sound
    const startTickTock = (timeLeft, onComplete) => {
        console.log('Starting tick-tock countdown for', timeLeft, 'seconds');
        
        if (tickIntervalRef.current) {
            clearTimeout(tickIntervalRef.current);
            tickIntervalRef.current = null;
        }

        let currentTime = timeLeft;

        const tick = () => {
            console.log('Tick at', currentTime, 'seconds');
            
            if (currentTime <= 0) {
                if (tickIntervalRef.current) {
                    clearTimeout(tickIntervalRef.current);
                    tickIntervalRef.current = null;
                }
                playWhistle();
                if (onComplete) onComplete();
                return;
            }

            // Tick sound - frequency and speed based on time remaining
            if (currentTime <= 5) {
                // Fast tick-tock for last 5 seconds
                playBeep(currentTime % 2 === 0 ? 800 : 600, 0.05, 0.5);
            } else if (currentTime <= 10) {
                // Medium speed
                playBeep(currentTime % 2 === 0 ? 700 : 550, 0.08, 0.4);
            } else {
                // Slow tick
                playBeep(600, 0.1, 0.3);
            }

            currentTime--;
            
            // Schedule next tick with dynamic delay
            if (currentTime >= 0) {
                const delay = currentTime <= 5 ? 500 : currentTime <= 10 ? 750 : 1000;
                tickIntervalRef.current = setTimeout(tick, delay);
            }
        };

        // Start the first tick immediately
        tick();
    };

    const stopTickTock = () => {
        if (tickIntervalRef.current) {
            clearTimeout(tickIntervalRef.current);
            tickIntervalRef.current = null;
        }
    };

    // Whistle sound (end of countdown)
    const playWhistle = () => {
        if (!audioContextRef.current) return;
        
        const ctx = audioContextRef.current;
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.type = 'sine';
        
        // Create whistle effect with frequency sweep
        oscillator.frequency.setValueAtTime(1500, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(2500, ctx.currentTime + 0.1);
        oscillator.frequency.exponentialRampToValueAtTime(1800, ctx.currentTime + 0.3);

        gainNode.gain.setValueAtTime(0.4, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.4);
    };

    // New question sound
    const playNewQuestion = () => {
        if (!audioContextRef.current) return;
        
        const ctx = audioContextRef.current;
        
        // Resume audio context if suspended
        if (ctx.state === 'suspended') {
            ctx.resume();
        }
        
        console.log('Playing new question sound');
        
        // Play a rising arpeggio
        [400, 500, 600, 800].forEach((freq, index) => {
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);

            oscillator.frequency.value = freq;
            oscillator.type = 'triangle';

            const startTime = ctx.currentTime + (index * 0.1);
            gainNode.gain.setValueAtTime(0.2, startTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.15);

            oscillator.start(startTime);
            oscillator.stop(startTime + 0.15);
        });
    };

    // Game over / results sound
    const playGameOver = () => {
        if (!audioContextRef.current) return;
        
        const ctx = audioContextRef.current;
        
        // Play a victorious fanfare
        const notes = [
            { freq: 523, time: 0 },      // C
            { freq: 659, time: 0.15 },   // E
            { freq: 784, time: 0.3 },    // G
            { freq: 1047, time: 0.5 }    // C (high)
        ];

        notes.forEach(note => {
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);

            oscillator.frequency.value = note.freq;
            oscillator.type = 'triangle';

            const startTime = ctx.currentTime + note.time;
            gainNode.gain.setValueAtTime(0.3, startTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.4);

            oscillator.start(startTime);
            oscillator.stop(startTime + 0.4);
        });
    };

    return {
        startTickTock,
        stopTickTock,
        playWhistle,
        playNewQuestion,
        playGameOver,
        playBeep
    };
};
