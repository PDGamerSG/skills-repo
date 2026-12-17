"""Install this skill's Open Sans fonts for the current Windows user."""
import ctypes
import hashlib
import os
from pathlib import Path
import shutil
import sys


def main():
    if sys.platform != "win32":
        raise SystemExit("Install assets/fonts/*.ttf with your operating system's font manager.")
    import winreg
    source = Path(__file__).resolve().parents[1] / "assets" / "fonts"
    target = Path(os.environ["LOCALAPPDATA"]) / "Microsoft" / "Windows" / "Fonts"
    target.mkdir(parents=True, exist_ok=True)
    fonts = {"OpenSans-Regular.ttf": "Open Sans (TrueType)",
             "OpenSans-Bold.ttf": "Open Sans Bold (TrueType)"}
    with winreg.CreateKey(winreg.HKEY_CURRENT_USER,
                         r"Software\Microsoft\Windows NT\CurrentVersion\Fonts") as key:
        for filename, registry_name in fonts.items():
            src, dst = source / filename, target / filename
            if not src.is_file():
                raise SystemExit(f"Missing font asset: {src}")
            if dst.is_file():
                if hashlib.sha256(dst.read_bytes()).digest() != hashlib.sha256(src.read_bytes()).digest():
                    raise SystemExit(f"A different font already exists at {dst}; preserve it and review manually.")
            else:
                shutil.copy2(src, dst)
            winreg.SetValueEx(key, registry_name, 0, winreg.REG_SZ, str(dst))
            if not ctypes.windll.gdi32.AddFontResourceExW(str(dst), 0, None):
                raise SystemExit(f"Windows could not load {dst}")
            print(f"Available: {registry_name}")
    ctypes.windll.user32.SendMessageTimeoutW(0xFFFF, 0x001D, 0, 0, 2, 1000, None)
    print("Start a fresh Word/export process to use the fonts.")


if __name__ == "__main__":
    main()
