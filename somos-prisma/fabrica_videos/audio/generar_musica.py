#!/usr/bin/env python3
"""Música de fondo ORIGINAL para la fábrica de videos (Somos Prisma).

Se genera por código (cuerdas pulsadas Karplus-Strong + colchón suave), así que no tiene
licencia de terceros ni requiere cuenta ni pago: es obra propia de Somos Prisma.
Progresión I–vi–IV–V en Do mayor, 80 pulsos por minuto, 64 s, arpegio tranquilo.

Uso:  python3 audio/generar_musica.py   (solo necesita numpy)
Sale: audio/musica_calma_original_v1.wav (48 kHz, estéreo) y una copia .m4a liviana (la que usan los videos)
"""
import wave
from pathlib import Path
import numpy as np

SR = 48000
BPM = 80
DUR = 64.0
rng = np.random.default_rng(7)  # determinista: siempre el mismo archivo


def hz(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def pulsada(f, dur, brillo=0.5, amp=0.25):
    """Cuerda pulsada (Karplus-Strong) con filtro suave: suena tipo arpa / guitarra de nylon."""
    n = int(dur * SR)
    p = max(2, int(SR / f))
    buf = rng.uniform(-1, 1, p)
    # ruido inicial filtrado = ataque menos brillante
    for _ in range(3):
        buf = 0.5 * (buf + np.roll(buf, 1))
    out = np.zeros(n)
    decay = 0.996 - 0.004 * (1 - brillo)
    idx = 0
    for i in range(n):
        out[i] = buf[idx]
        nxt = (idx + 1) % p
        buf[idx] = decay * 0.5 * (buf[idx] + buf[nxt])
        idx = nxt
    env = np.minimum(1, np.arange(n) / (0.004 * SR))
    return out * env * amp


def colchon(freqs, dur, amp=0.05):
    t = np.arange(int(dur * SR)) / SR
    s = sum(np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t + 0.5) for f in freqs)
    env = np.minimum(1, t / 1.2) * np.minimum(1, (dur - t) / 1.2)
    return s * env * amp / len(freqs)


def main():
    n = int(DUR * SR)
    L = np.zeros(n)
    R = np.zeros(n)
    beat = 60 / BPM
    # acordes (raíz MIDI y tríada) — Do, La menor, Fa, Sol
    acordes = [(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [57, 60, 65]), (43, [55, 59, 62])]
    patron = [0, 1, 2, 1, 0, 2, 1, 2]  # arpegio en corcheas
    compas = 4 * beat
    k = 0
    t0 = 0.0
    while t0 < DUR - 0.5:
        raiz, triada = acordes[k % 4]
        # colchón del compás
        c = colchon([hz(m) for m in triada], min(compas + 0.8, DUR - t0), 0.05)
        a = int(t0 * SR)
        L[a:a + len(c)] += c[: n - a]
        R[a:a + len(c)] += c[: n - a]
        # bajo pulsado en el 1 y el 3
        for b in (0, 2):
            ts = t0 + b * beat
            if ts >= DUR - 0.3:
                continue
            s = pulsada(hz(raiz), min(2.5, DUR - ts), 0.3, 0.22)
            i = int(ts * SR)
            m = min(len(s), n - i)
            L[i:i + m] += s[:m]
            R[i:i + m] += s[:m] * 0.9
        # arpegio en corcheas, una octava arriba en la segunda mitad del ciclo
        for j, g in enumerate(patron):
            ts = t0 + j * beat / 2
            if ts >= DUR - 0.3:
                continue
            nota = triada[g] + (12 if (k // 4) % 2 == 1 and j % 4 == 3 else 0)
            vel = 0.13 if j % 2 == 0 else 0.09
            s = pulsada(hz(nota), min(1.8, DUR - ts), 0.6, vel)
            i = int(ts * SR)
            m = min(len(s), n - i)
            pan = 0.35 + 0.3 * ((j % 3) / 2)
            L[i:i + m] += s[:m] * (1 - pan)
            R[i:i + m] += s[:m] * pan
        t0 += compas
        k += 1
    # eco suave (3/8 de pulso) para dar aire
    d = int(beat * 0.75 * SR)
    for ch_a, ch_b in ((L, R), (R, L)):
        eco = np.zeros(n)
        eco[d:] = ch_b[:-d] * 0.22
        ch_a += eco
    # paso bajo suave (un polo) para quitar brillo
    for ch in (L, R):
        y = 0.0
        a = 0.35
        for i in range(n):
            y += a * (ch[i] - y)
            ch[i] = y
    mezcla = np.stack([L, R], axis=1)
    fade = int(2.0 * SR)
    mezcla[-fade:] *= np.linspace(1, 0, fade)[:, None]
    mezcla *= 0.6 / np.max(np.abs(mezcla))  # pico -4,4 dBFS
    datos = (mezcla * 32767).astype('<i2')
    out = Path(__file__).with_name('musica_calma_original_v1.wav')
    with wave.open(str(out), 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(datos.tobytes())
    import subprocess
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(out), '-c:a', 'aac', '-b:a', '160k', str(out.with_suffix('.m4a'))], check=True)
    print(f'listo: {out} y {out.with_suffix(".m4a").name} ({DUR:.0f} s)')


if __name__ == '__main__':
    main()
