// This file resizes the uploaded image so the browser storage does not fill up
export function resizeImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      // Poster size: 400 x 600, cropping the excess
      const canvas = document.createElement('canvas');
      canvas.width = 400;
      canvas.height = 600;
      const scale = Math.max(400 / image.width, 600 / image.height);
      const w = image.width * scale;
      const h = image.height * scale;
      canvas.getContext('2d').drawImage(image, (400 - w) / 2, (600 - h) / 2, w, h);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.8));
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('not an image'));
    };
    image.src = url;
  });
}
