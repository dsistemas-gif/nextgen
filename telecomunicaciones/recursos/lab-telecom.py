"""Laboratorio de Teoría de las Telecomunicaciones. Universidad INSUCO.
Necesita numpy. Cada función corresponde a un ejemplo del libro.
Uso: python lab-telecom.py            ejecuta todas las demostraciones
     python lab-telecom.py misterio   analiza senal-misteriosa.wav"""
import sys, wave, heapq
from collections import Counter
import numpy as np

fs = 8000                                # muestras por segundo


def picos(x, fs, cuantos=3):             # 2.2
    """Devuelve las frecuencias más intensas de una señal."""
    X = np.abs(np.fft.rfft(x)) / (len(x) / 2)
    f = np.fft.rfftfreq(len(x), 1 / fs)
    orden = np.argsort(X)[::-1][:cuantos]
    return [(float(f[k]), round(float(X[k]), 2)) for k in sorted(orden)]


def pasabanda(x, fs, bajo, alto):        # 2.5
    """Filtro ideal por FFT: conserva solo las frecuencias entre bajo y alto."""
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / fs)
    X[(f < bajo) | (f > alto)] = 0
    return np.fft.irfft(X, len(x))


def ber_bpsk(ebn0_db, n=1_000_000, semilla=1):   # 3.2
    """Transmite n bits en BPSK con ruido y cuenta los errores."""
    r = np.random.default_rng(semilla)
    bits = r.integers(0, 2, n)
    s = 1 - 2 * bits
    sigma = np.sqrt(1 / (2 * 10 ** (ebn0_db / 10)))
    y = s + sigma * r.standard_normal(n)
    return float(np.mean((y < 0) != bits))


def huffman(texto):                      # 5.1
    """Construye un código de Huffman."""
    cola = [[n, i, {c: ""}] for i, (c, n) in enumerate(sorted(Counter(texto).items()))]
    heapq.heapify(cola)
    i = len(cola)
    while len(cola) > 1:
        a, b = heapq.heappop(cola), heapq.heappop(cola)
        d = {c: "0" + k for c, k in a[2].items()} | {c: "1" + k for c, k in b[2].items()}
        heapq.heappush(cola, [a[0] + b[0], i, d])
        i += 1
    return cola[0][2]


def entropia(texto):                     # 5.1
    p = np.array(list(Counter(texto).values())) / len(texto)
    return float(-(p * np.log2(p)).sum())


def hamming74(d):                        # 5.2
    """Orden de los bits: p1 p2 d1 p3 d2 d3 d4."""
    d1, d2, d3, d4 = d
    return [d1 ^ d2 ^ d4, d1 ^ d3 ^ d4, d1, d2 ^ d3 ^ d4, d2, d3, d4]


def corrige74(r):                        # 5.2
    r = list(r)
    s = 0
    for k in range(7):
        if r[k]:
            s ^= k + 1                   # la suma de posiciones con 1 señala el error
    if s:
        r[s - 1] ^= 1
    return r, s


def lee_wav(nombre):
    with wave.open(nombre) as w:
        return np.frombuffer(w.readframes(w.getnframes()), dtype="<i2") / 32768, w.getframerate()


if __name__ == "__main__":
    if sys.argv[1:] == ["misterio"]:
        x, fs = lee_wav("senal-misteriosa.wav")
        print(len(x), "muestras a", fs, "Hz")
        print("Señal completa:", picos(x, fs, 1))
        sys.exit()
    t = np.arange(fs) / fs
    x = np.sin(2 * np.pi * 440 * t) + 0.5 * np.sin(2 * np.pi * 1000 * t) + 0.8 * np.sin(2 * np.pi * 60 * t)
    print("2.2 picos:", picos(x, fs))
    print("2.5 después de filtrar de 300 a 3400 Hz:", picos(pasabanda(x, fs, 300, 3400), fs, 2))
    print("2.3 convolución:", np.convolve([1, 2, 3], [0.5, 0.5]))
    for e in (0, 4, 8):
        print(f"3.2 BPSK con Eb/N0 = {e} dB: tasa de error {ber_bpsk(e):.6f}")
    m = "TELECOMUNICACIONES"
    c = huffman(m)
    n = sum(len(c[z]) for z in m)
    print(f"5.1 {m}: entropía {entropia(m):.3f} bits, Huffman {n} bits ({n / len(m):.3f} por letra)")
    e = hamming74([1, 0, 1, 1])
    r = e.copy()
    r[4] ^= 1
    print("5.2 enviado", e, "recibido", r, "corregido y posición", corrige74(r))
