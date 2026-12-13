import { put, head, del } from '@vercel/blob';

export async function uploadBeatFile(beatName, licenseType, fileBuffer, options = {}) {
  const { beatFiles } = await import('../data/beat-files.js');

  if (!beatFiles[beatName] || !beatFiles[beatName][licenseType]) {
    throw new Error(`Invalid beat name or license type: ${beatName}, ${licenseType}`);
  }

  const blobPath = beatFiles[beatName][licenseType].blobPath;

  try {
    const blob = await put(blobPath, fileBuffer, {
      access: 'public',
      ...options,
    });

    return {
      url: blob.url,
      pathname: blob.pathname,
      contentType: blob.contentType,
      contentDisposition: blob.contentDisposition,
      size: blob.size,
    };
  } catch (error) {
    console.error('Error uploading beat file to Vercel Blob:', error);
    throw new Error('Failed to upload beat file');
  }
}

export async function getBeatFileUrl(beatName, licenseType) {
  const { beatFiles } = await import('../data/beat-files.js');

  if (!beatFiles[beatName] || !beatFiles[beatName][licenseType]) {
    throw new Error(`Invalid beat name or license type: ${beatName}, ${licenseType}`);
  }

  const blobPath = beatFiles[beatName][licenseType].blobPath;

  try {
    const blob = await head(blobPath);
    return blob.url;
  } catch (error) {
    console.error('Error getting beat file URL from Vercel Blob:', error);
    throw new Error('Beat file not found');
  }
}

export async function deleteBeatFile(beatName, licenseType) {
  const { beatFiles } = await import('../data/beat-files.js');

  if (!beatFiles[beatName] || !beatFiles[beatName][licenseType]) {
    throw new Error(`Invalid beat name or license type: ${beatName}, ${licenseType}`);
  }

  const blobPath = beatFiles[beatName][licenseType].blobPath;

  try {
    await del(blobPath);
    return true;
  } catch (error) {
    console.error('Error deleting beat file from Vercel Blob:', error);
    throw new Error('Failed to delete beat file');
  }
}

export async function getBlobByPath(blobPath) {
  if (!blobPath) {
    throw new Error('Blob path is required');
  }

  try {
    return await head(blobPath);
  } catch (error) {
    console.error('Error finding beat file in Vercel Blob:', error);
    return null;
  }
}