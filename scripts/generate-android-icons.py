#!/usr/bin/env python3
"""Gera todos os ícones Android (legado, redondo e adaptativo) a partir dos ícones PWA do Forja 2024."""
from pathlib import Path
from PIL import Image, ImageDraw

BG_HEX = "#0F1115"
BG_RGB = (15, 17, 21, 255)

LEGACY_SIZES = {
    "mdpi": 48,
    "hdpi": 72,
    "xhdpi": 96,
    "xxhdpi": 144,
    "xxxhdpi": 192,
}

ADAPTIVE_SIZES = {
    "mdpi": 108,
    "hdpi": 162,
    "xhdpi": 216,
    "xxhdpi": 324,
    "xxxhdpi": 432,
}


def rounded_mask(size: int, radius: int) -> Image.Image:
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)
    return mask


def circle_mask(size: int) -> Image.Image:
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse([0, 0, size - 1, size - 1], fill=255)
    return mask


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    res_dir = root / "android" / "app" / "src" / "main" / "res"
    if not res_dir.exists():
        raise SystemExit(f"Diretório Android não encontrado: {res_dir}")

    base_icon = Image.open(root / "public" / "pwa-512x512.png").convert("RGBA")
    maskable_icon = Image.open(root / "public" / "pwa-maskable-512x512.png").convert("RGBA")

    for density, size in LEGACY_SIZES.items():
        out_dir = res_dir / f"mipmap-{density}"
        out_dir.mkdir(parents=True, exist_ok=True)

        # Ícone legado quadrado com cantos levemente arredondados
        sq = base_icon.resize((size, size), Image.Resampling.LANCZOS)
        sq_out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        sq_out.paste(sq, (0, 0), rounded_mask(size, max(2, int(size * 0.18))))
        sq_out.save(out_dir / "ic_launcher.png", "PNG")

        # Ícone legado redondo usando versão maskable (com safe zone)
        rd = maskable_icon.resize((size, size), Image.Resampling.LANCZOS)
        rd_out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        rd_out.paste(rd, (0, 0), circle_mask(size))
        rd_out.save(out_dir / "ic_launcher_round.png", "PNG")

    for density, size in ADAPTIVE_SIZES.items():
        out_dir = res_dir / f"mipmap-{density}"
        out_dir.mkdir(parents=True, exist_ok=True)

        # Foreground adaptativo (108dp) com o ícone maskable centralizado no fundo #0F1115
        fg = maskable_icon.resize((size, size), Image.Resampling.LANCZOS)
        canvas = Image.new("RGBA", (size, size), BG_RGB)
        canvas.paste(fg, (0, 0), fg)
        canvas.save(out_dir / "ic_launcher_foreground.png", "PNG")

    values_dir = res_dir / "values"
    values_dir.mkdir(parents=True, exist_ok=True)
    (values_dir / "ic_launcher_background.xml").write_text(
        f'<?xml version="1.0" encoding="utf-8"?>\n'
        f'<resources>\n'
        f'    <color name="ic_launcher_background">{BG_HEX}</color>\n'
        f'</resources>\n',
        encoding="utf-8",
    )

    anydpi_dir = res_dir / "mipmap-anydpi-v26"
    anydpi_dir.mkdir(parents=True, exist_ok=True)
    adaptive_xml = (
        '<?xml version="1.0" encoding="utf-8"?>\n'
        '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
        '    <background android:drawable="@color/ic_launcher_background"/>\n'
        '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n'
        '</adaptive-icon>\n'
    )
    (anydpi_dir / "ic_launcher.xml").write_text(adaptive_xml, encoding="utf-8")
    (anydpi_dir / "ic_launcher_round.xml").write_text(adaptive_xml, encoding="utf-8")

    # Garante que splash/ícones antigos em drawable não interfiram
    print("Ícones Android do Forja 2024 gerados com sucesso em:", res_dir)


if __name__ == "__main__":
    main()
