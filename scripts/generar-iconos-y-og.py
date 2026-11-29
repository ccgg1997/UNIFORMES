#!/usr/bin/env python3
"""Genera los iconos del sitio y la imagen para compartir (Open Graph).

Por qué existe: el único icono era public/images/brand/isotipo.webp, de
256x300. Google Search solo muestra favicons cuadrados y con lado múltiplo de
48 px, y /favicon.ico respondía 404. Desde el 29-nov-2026 la fuente de los
iconos es la mascota (scripts/assets/mascota-conejito-1024.webp). La imagen de Open Graph era la foto del
hero (1134x1070, casi cuadrada y en WebP), que WhatsApp, Facebook y X recortan
mal; además mostraba estudiantes generados con IA en vez de las prendas reales.

Salidas:
    src/app/favicon.ico                 16, 32 y 48 px (convención de Next)
    src/app/icon.png                    512x512
    src/app/apple-icon.png              180x180, fondo blanco (iOS pinta negro lo transparente)
    public/images/og/manantial-de-moda.jpg   1200x630, fotos reales de las prendas

Uso:
    python scripts/generar-iconos-y-og.py

Requiere Pillow. Es una herramienta de assets, no del build: el sitio solo
consume los archivos resultantes. La tipografía es Geist (licencia OFL), la que
trae Next en node_modules/next/dist/compiled/@vercel/og/.
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
APP = ROOT / "src" / "app"
FONT = ROOT / "node_modules" / "next" / "dist" / "compiled" / "@vercel" / "og" / "Geist-Regular.ttf"

# Colores de src/app/globals.css
SURFACE_BLUE = (245, 248, 252)
PRIMARY = (8, 72, 184)
GOLD = (231, 165, 27)
INK = (7, 28, 58)
MUTED = (102, 112, 133)
WHITE = (255, 255, 255)


# Mascota de la marca (conejito con gafas, aprobada el 29-nov-2026). Fuente en
# alta: la de public/images/brand/mascota.webp mide 218x300 y no alcanza para
# un icono de 512.
MASCOTA = ROOT / "scripts" / "assets" / "mascota-conejito-1024.webp"


def square(img: Image.Image, margin: float) -> Image.Image:
    """Recorta lo transparente y centra en un lienzo cuadrado transparente."""
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    side = int(max(img.size) * margin)
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    canvas.paste(img, ((side - img.width) // 2, (side - img.height) // 2), img)
    return canvas


def write_icons() -> None:
    mascota = Image.open(MASCOTA).convert("RGBA")

    # Icono grande y de iOS: la mascota completa (orejas, cara y saco).
    full = square(mascota, 1.06)
    full.resize((512, 512), Image.LANCZOS).save(APP / "icon.png", optimize=True)

    apple = Image.new("RGBA", (180, 180), WHITE + (255,))
    inner = full.resize((156, 156), Image.LANCZOS)
    apple.paste(inner, (12, 12), inner)
    apple.convert("RGB").save(APP / "apple-icon.png", optimize=True)

    # Favicon (16 a 48 px): solo la cara con las gafas. Con las orejas y el
    # saco completos, a 16 px se veía una mancha.
    face = square(mascota.crop((175, 205, 825, 855)), 1.0)
    face.resize((48, 48), Image.LANCZOS).save(
        APP / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)]
    )


def rounded(img: Image.Image, radius: int) -> Image.Image:
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, *img.size), radius, fill=255)
    out = img.convert("RGBA")
    out.putalpha(mask)
    return out


def card(path: Path, width: int) -> Image.Image:
    photo = Image.open(path).convert("RGB")
    height = round(width * photo.height / photo.width)
    photo = photo.resize((width, height), Image.LANCZOS)
    border = 8
    frame = Image.new("RGB", (width + border * 2, height + border * 2), WHITE)
    frame.paste(photo, (border, border))
    return rounded(frame, 28)


def shadow(size: tuple[int, int], radius: int) -> Image.Image:
    from PIL import ImageFilter

    layer = Image.new("RGBA", (size[0] + 60, size[1] + 60), (0, 0, 0, 0))
    ImageDraw.Draw(layer).rounded_rectangle(
        (30, 38, size[0] + 30, size[1] + 38), radius, fill=(7, 28, 58, 46)
    )
    return layer.filter(ImageFilter.GaussianBlur(14))


def text(draw: ImageDraw.ImageDraw, xy, value, size, fill, weight=0) -> int:
    font = ImageFont.truetype(str(FONT), size)
    # Geist solo trae el peso regular: el trazo simula el semibold/bold.
    draw.text(xy, value, font=font, fill=fill, stroke_width=weight, stroke_fill=fill)
    return draw.textbbox(xy, value, font=font, stroke_width=weight)[3]


def write_og() -> None:
    W, H = 1200, 630
    canvas = Image.new("RGBA", (W, H), SURFACE_BLUE + (255,))
    draw = ImageDraw.Draw(canvas)

    # Círculo suave detrás de las prendas, como el escenario del hero.
    draw.ellipse((660, 20, 1260, 620), fill=(232, 240, 251, 255))

    # Prendas reales: jardinera, camibuso y sudadera.
    productos = PUBLIC / "images" / "productos"
    cards = [
        (card(productos / "arqui-jardinera.webp", 250), (700, 120), -6),
        (card(productos / "comfandi-camibuso.webp", 250), (930, 70), 5),
        (card(productos / "comfandi-sudadera.webp", 230), (835, 290), -2),
    ]
    for img, (x, y), angle in cards:
        rotated = img.rotate(angle, expand=True, resample=Image.BICUBIC)
        sh = shadow(rotated.size, 28)
        canvas.alpha_composite(sh, (x - 30, y - 30))
        canvas.alpha_composite(rotated, (x, y))

    # Marca y mensaje.
    wordmark = Image.open(PUBLIC / "images" / "brand" / "wordmark.webp").convert("RGBA")
    ww = 440
    wordmark = wordmark.resize((ww, round(ww * wordmark.height / wordmark.width)), Image.LANCZOS)
    canvas.alpha_composite(wordmark, (72, 70))

    y = 70 + wordmark.height + 44
    draw.rounded_rectangle((74, y, 74 + 64, y + 5), 3, fill=GOLD + (255,))
    y += 30
    y = text(draw, (72, y), "Uniformes escolares", 58, INK, 2) + 6
    y = text(draw, (72, y), "en Cali", 58, PRIMARY, 2) + 26
    y = text(draw, (72, y), "Colegios Arquidiocesanos y Comfandi", 30, INK, 1) + 14
    text(draw, (72, y), "Tallas y precios en línea · Pide por WhatsApp", 26, MUTED)

    out = PUBLIC / "images" / "og" / "manantial-de-moda.jpg"
    out.parent.mkdir(parents=True, exist_ok=True)
    canvas.convert("RGB").save(out, "JPEG", quality=84, optimize=True, progressive=True)


if __name__ == "__main__":
    write_icons()
    write_og()
    print("OK iconos en src/app y OG en public/images/og/manantial-de-moda.jpg")
