import type { Area } from "react-easy-crop";

/**
 * @function cropImage contient la logique pour redimensionner une image sélectionnée
 * @param src Source de l'image
 * @param area Objet contenant les dimensions et coordonnées de recadrage
 * @returns Blob de l'image redimensionnée
 */
export const cropImage = async (src: string, area: Area): Promise<Blob> => {
  const img = new Image();
  img.src = src;
  await new Promise((response) => (img.onload = response));

  const canvas = document.createElement("canvas");
  canvas.width = area.width;
  canvas.height = area.height;

  canvas
    .getContext("2d")
    ?.drawImage(
      img,
      area.x,
      area.y,
      area.width,
      area.height,
      0,
      0,
      area.width,
      area.height,
    );

  return new Promise((response) =>
    canvas.toBlob((blob) => response(blob!), "image/webp"),
  );
};
