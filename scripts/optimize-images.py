#!/usr/bin/env python3
"""
Do NOT shrink PNGs in place — that causes blurry images.

This project uses full-resolution PNGs in /public and Next.js <Image>
with quality=95 to serve fast WebP at the correct width per device.

No script action required for normal deploys.
"""

if __name__ == "__main__":
    print(__doc__)
