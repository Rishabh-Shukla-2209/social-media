import sharp from 'sharp';
import ffmpeg from 'fluent-ffmpeg';
import { PassThrough } from 'stream';

async function compressImage(buffer, mimeType) {
  const image = sharp(buffer).resize({ width: 1024 });

  if (mimeType === 'image/png') {
    return await image.png({ compressionLevel: 9 }).toBuffer();
  } else if (mimeType === 'image/webp') {
    return await image.webp({ quality: 80 }).toBuffer();
  } else if (mimeType === 'image/tiff') {
    return await image.tiff().toBuffer();
  } else {
    // Default to JPEG for everything else
    return await image.jpeg({ quality: 80 }).toBuffer();
  }
}

function compressVideo(buffer, mimeType) {
  return new Promise((resolve, reject) => {
    const inputStream = new PassThrough();
    inputStream.end(buffer);

    const outputChunks = [];
    const outputStream = new PassThrough();

    outputStream.on('data', (chunk) => outputChunks.push(chunk));
    outputStream.on('end', () => resolve(Buffer.concat(outputChunks)));
    outputStream.on('error', reject);

    let command = ffmpeg(inputStream).videoCodec('libx264').size('?x720').outputOptions('-crf 28');

    // Choose output format based on input MIME type or default
    if (mimeType === 'video/webm') {
      command = command.videoCodec('libvpx').audioCodec('libvorbis').format('webm');
    } else if (mimeType === 'video/avi') {
      command = command.format('avi');
    } else if (mimeType === 'video/mov' || mimeType === 'video/quicktime') {
      command = command.format('mov');
    } else {
      command = command.format('mp4'); // default output format
    }

    command.on('error', reject).pipe(outputStream, { end: true });
  });
}

export async function compressMedia(buffer, mimeType) {
  if (mimeType.startsWith('image/')) {
    return compressImage(buffer, mimeType);
  } else if (mimeType.startsWith('video/')) {
    return compressVideo(buffer, mimeType);
  } else {
    // No compression for other types, return original buffer
    return buffer;
  }
}
