"""Periodic wind sea gradients for the harbour shader. Requires numpy."""
from pathlib import Path
import numpy as np

n = 256
x, z = np.meshgrid(*(np.fft.fftfreq(n) * n,) * 2)
k = np.hypot(x, z)
k[0, 0] = 1
# Phillips-type spectrum, attenuate wavelengths outside each cascade's band.
noise = np.fft.fft2(np.random.default_rng(815).standard_normal((n, n)))
h = noise * np.exp(-(8 / k)**2 - (k / 85)**2) * np.hypot(.26, x / k) / k**2
h[0, 0] = 0

def encode(spectrum):
    signal = np.fft.ifft2(spectrum).real
    return np.clip(np.round(127.5 + signal * (37 / signal.std())), 0, 255).astype('u1')

# Local slope components, elevation and negative Laplacian (crest curvature).
np.stack([encode(v) for v in (1j*x*h, 1j*z*h, h, k*k*h)], axis=-1).tofile(
    Path(__file__).parent / 'public/waves.bin')
