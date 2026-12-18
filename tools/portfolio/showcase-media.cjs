// Compact web copies only. High-resolution viewing and downloads use the approved originals.
const fs = require('node:fs');
const sharp = require('sharp');
const dest = 'assets/showcase/';
const sources = require('../../library/manifest.json').cases;

async function build() {
  fs.mkdirSync(dest, { recursive: true });
  const inputs = [
    ['mat', 'assets/backgrounds/workbench.png', 1500],
    ['wood', 'assets/backgrounds/walnut-desktop.png', 1585],
    ['paper', 'assets/objects/photo-paper.png', 1080],
    ['viewer', '展示素材/05-作品集接入/photo2model/viewer.png', 1536],
    ['printer', 'assets/objects/printer.png', 1350],
  ];
  for (const photo of sources) {
    const reviewed = key => JSON.parse(fs.readFileSync('library/' + photo.id + '/generation/' + key + '.json')).output;
    inputs.push([photo.id, photo.source, 820], [photo.id + '-print', reviewed('weathered-diorama'), 860]);
    if (photo.id === 'hotdog') {
      for (const id of ['bare', 'primed', 'painted']) inputs.push([id, reviewed(id + '-diorama'), 760]);
    }
    if (photo.id === 'restaurant') {
      for (const id of ['studio', 'workbench', 'box']) inputs.push([id, reviewed('weathered-' + id), 760]);
    }
  }
  for (const [name, file, width] of inputs) {
    await sharp(file).resize({width, withoutEnlargement:true}).webp({quality:90}).toFile(dest + name + '.webp');
  }
}
build().catch(error => {console.error(error);process.exitCode=1;});
