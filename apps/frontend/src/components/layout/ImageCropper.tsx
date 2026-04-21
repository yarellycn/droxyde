"use client";
import { useState } from "react";
import Cropper, { Point, Area } from "react-easy-crop";
import { cropImage } from "@/utils/cropImage";

// 1. Définition des types pour les Props
interface ImageCropperProps {
  image: string;
  onCropComplete: (croppedBlob: Blob) => void;
  onCancel: () => void;
}

export const ImageCropper = ({
  image,
  onCropComplete,
  onCancel,
}: ImageCropperProps) => {
  // 2. Typage des états
  // Point correspond à { x: number, y: number }
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState<number>(1);

  // L'area est null au départ, puis devient un objet Area
  const [area, setArea] = useState<Area | null>(null);

  const handleSave = async () => {
    // Sécurité : on vérifie que l'area a bien été définie par le Cropper
    if (!area) return;

    try {
      const blob = await cropImage(image, area);
      onCropComplete(blob);
    } catch (error) {
      console.error("Erreur lors du recadrage :", error);
    }
  };

  return (
    <div className="fixed inset-0 z-60 bg-black/90 flex flex-col">
      <div className="relative flex-1">
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={1}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          // On récupère le deuxième argument (pixels) qui correspond au type Area
          onCropComplete={(_, croppedAreaPixels) => setArea(croppedAreaPixels)}
        />
      </div>
      <div className="p-6 bg-[#1d2434] flex justify-between gap-4">
        <button
          type="button"
          onClick={onCancel}
          className="text-white bg-gray-600 px-4 py-2 rounded-lg"
        >
          Annuler
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={!area}
          className="bg-[#895af6] disabled:opacity-50 text-white px-6 py-2 rounded-lg font-bold"
        >
          Valider le cadrage
        </button>
      </div>
    </div>
  );
};
