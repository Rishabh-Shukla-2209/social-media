import streamifier from 'streamifier'
import cloudinary from '../config/cloudinary'

function uploadToCloudinary(buffer, folder) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'auto' },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    streamifier.createReadStream(buffer).pipe(stream);
  });
}

export async function uploadMedia(files = [], folder = 'products') {
  if (!files.length) return [];

  const uploadPromises = files.map(async (file) => {
    const compressedBuffer = await compressMedia(file.buffer, file.mimetype);
    return uploadToCloudinary(compressedBuffer, folder);
  });

  const results = await Promise.all(uploadPromises);
  return results;
}
