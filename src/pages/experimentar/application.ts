import type { Wallpaper } from '../../config/catalog';
// Normalized image coordinates projected from the camera used for the Blender renders.
const projection = {
  topLeft: [0.082389, -0.021031],
  topRight: [1.014616, 0.036499],
  bottomLeft: [0.082389, 0.747356],
  depth: [-0.022939, 0.036531],
  height: 4.07,
  width: 8,
};

const textureWidth = 1280;
const textureHeight = Math.round(textureWidth * projection.height / projection.width);
const strips = 8;
const stripDelay = 128;
const stripDuration = 920;
export const duration = stripDuration + stripDelay * (strips - 1);

export async function loadWallpaper(context: CanvasRenderingContext2D, paper: Wallpaper) {
  const image = new Image();
  image.src = paper.url_imagem;
  await image.decode();
  let tile: CanvasImageSource = image;
  let tileWidth = image.naturalWidth;
  if (paper.textureInset) {
    const left = Math.round(image.naturalWidth * paper.textureInset);
    const top = Math.round(image.naturalHeight * paper.textureInset);
    const cropped = document.createElement('canvas');
    cropped.width = image.naturalWidth - left * 2;
    cropped.height = image.naturalHeight - top * 2;
    const cropContext = cropped.getContext('2d');
    if (!cropContext) throw new Error('Textura indisponível');
    cropContext.drawImage(image, left, top, cropped.width, cropped.height, 0, 0, cropped.width, cropped.height);
    tile = cropped;
    tileWidth = cropped.width;
  }

  const pattern = context.createPattern(tile, 'repeat');
  if (!pattern) throw new Error('Textura indisponível');
  const scale = paper.repeatWidth / tileWidth;
  pattern.setTransform(new DOMMatrix().scale(scale));
  return pattern;
}

export function createApplicationRenderer(context: CanvasRenderingContext2D) {
  const { canvas } = context;
  function project(x: number, y: number, depth = 0): [number, number] {
    const { topLeft, topRight, bottomLeft, depth: outward } = projection;
    const u = x / textureWidth;
    const v = y / textureHeight;
    return [
      canvas.width * (topLeft[0] + (topRight[0] - topLeft[0]) * u + (bottomLeft[0] - topLeft[0]) * v + outward[0] * depth),
      canvas.height * (topLeft[1] + (topRight[1] - topLeft[1]) * u + (bottomLeft[1] - topLeft[1]) * v + outward[1] * depth),
    ];
  }

  const origin = project(0, 0);
  const across = project(textureWidth, 0);
  const down = project(0, textureHeight);

  function wallTransform() {
    context.setTransform(
      (across[0] - origin[0]) / textureWidth,
      (across[1] - origin[1]) / textureWidth,
      (down[0] - origin[0]) / textureHeight,
      (down[1] - origin[1]) / textureHeight,
      origin[0],
      origin[1],
    );
  }

  function showRoll(pattern: CanvasPattern, start: number, width: number, height: number) {
    const radius = .104;
    const radiusPixels = radius * textureHeight / projection.height;
    const bandCount = 20;
    const centerY = height + radiusPixels * .68;
    const fade = Math.min(1, height / 17, (textureHeight - height) / 22);
    const getBandPoint = (x: number, angle: number) => project(
      x,
      centerY + radiusPixels * Math.sin(angle),
      radius * (.56 + Math.cos(angle) * 1.61),
    );

    context.save();
    context.globalAlpha = fade;
    for (let band = 0; band < bandCount; band++) {
      const angle = -Math.PI / 2 + Math.PI * band / bandCount;
      const nextAngle = -Math.PI / 2 + Math.PI * (band + 1) / bandCount;
      const left = getBandPoint(start, angle);
      const right = getBandPoint(start + width, angle);
      const next = getBandPoint(start, nextAngle);
      const bandHeight = Math.PI * radiusPixels / bandCount;
      const a = (right[0] - left[0]) / width;
      const b = (right[1] - left[1]) / width;
      const c = (next[0] - left[0]) / bandHeight;
      const d = (next[1] - left[1]) / bandHeight;
      const sourceY = height + bandHeight * band;

      context.setTransform(a, b, c, d, left[0] - a * start - c * sourceY, left[1] - b * start - d * sourceY);
      context.fillStyle = pattern;
      context.fillRect(start, sourceY, width, bandHeight + .6);
      const reflection = Math.max(0, Math.cos(angle)) * .25;
      const shadow = .26 * Math.pow((angle + Math.PI / 2) / Math.PI, 2);
      context.fillStyle = 'rgba(45,30,34,' + shadow + ')';
      context.fillRect(start, sourceY, width, bandHeight + .6);
      context.fillStyle = 'rgba(255,250,236,' + reflection + ')';
      context.fillRect(start, sourceY, width, bandHeight + .6);
    }
    context.resetTransform();
    const rim = start + width;
    for (const [size, color] of [[1, '#b08a62'], [.57, '#5e493d']] as const) {
      context.beginPath();
      for (let step = 0; step <= 32; step++) {
        const angle = 2 * Math.PI * step / 32;
        const point = project(rim, centerY + radiusPixels * size * Math.sin(angle), radius * (1.4 + size * Math.cos(angle)));
        if (step === 0) context.moveTo(...point);
        else context.lineTo(...point);
      }
      context.closePath();
      context.fillStyle = color;
      context.fill();
    }
    context.restore();
  }

  function render(pattern: CanvasPattern, elapsed: number) {
    context.resetTransform();
    context.clearRect(0, 0, canvas.width, canvas.height);
    wallTransform();
    context.fillStyle = pattern;

    if (elapsed === Infinity) {
      context.fillRect(0, 0, textureWidth, textureHeight);
      context.resetTransform();
      return;
    }

    const stripWidth = textureWidth / strips;
    for (let strip = 0; strip < strips; strip++) {
      const progress = Math.min(1, Math.max(0, (elapsed - strip * stripDelay) / stripDuration));
      const eased = progress < .5 ? 2 * progress ** 2 : 1 - (-2 * progress + 2) ** 2 / 2;
      const height = textureHeight * eased;
      const start = stripWidth * strip;
      context.fillStyle = pattern;
      context.fillRect(start, 0, stripWidth + (strip < strips - 1 ? .75 : 0), height);
      if (progress > .012 && progress < .994) {
        showRoll(pattern, start, stripWidth, height);
        wallTransform();
      }
    }
    context.resetTransform();
  }

  return render;
}
