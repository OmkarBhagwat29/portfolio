import { Color, MeshStandardMaterial } from "three";

export const configureMaterial = (material: MeshStandardMaterial) => {
  if (material.name === "#Aluminium") {
    configureAluminium(material);
  } else if (material.name === "Tombak") {
    configureTombak(material);
  } else if (material.name === "#Clear Glass") {
    configureaGlass(material);
    console.log(material);
  } else if (material.name === "#Fuge Hvid") {
    configureFugeHvid(material);
  } else if (material.name === "HSS Facade Fyld Panel") {
    configureFyldFacadePanel(material);
  }
};

const configureaGlass = (material: MeshStandardMaterial) => {
  material.transparent = true;
  material.opacity = 0.5;
  material.roughness = 0.1;
  material.metalness = 0.8;

  material.color.setRGB(0.8, 0.9, 1); // Light blue tint (R, G, B)

  material.emissive.setRGB(0.1, 0.1, 0.3); // Subtle blue glow
  material.emissiveIntensity = 5;
};

const configureTombak = (material: MeshStandardMaterial) => {
  material.color.setRGB(1, 1, 1);
  material.emissive = new Color(1.0, 0.7, 0.0);
  material.emissiveIntensity = 1.5;
  material.metalness = 1;
  material.roughness = 0.2;
  material.color.set(0x222200);
};

const configureAluminium = (material: MeshStandardMaterial) => {
  material.color.set(0, 0, 0); // Dark gray aluminum tint //0x5a5a5a

  material.metalness = 0.25; // High metalness for a realistic metallic look
  material.roughness = 0.3; // Slight roughness to avoid a perfect mirror effect
  material.emissive = new Color(0x222222); // Subtle dark glow
  material.emissiveIntensity = 0.5; // Low emissive intensity for a soft effect
};

const configureFyldFacadePanel = (material: MeshStandardMaterial) => {
  // Darker color (original: #D2BFC0, now darker #4F3E40)
  material.color.setRGB(0.4, 0.3, 0.3);

  // Non-reflective
  material.metalness = 0.1; // Low metalness (not metallic)
  material.roughness = 0.9; // High roughness (diffuse reflection)

  // Subtle emissive glow
  material.emissive.setRGB(0.05, 0.02, 0.02); // Very dark reddish-brown glow
  material.emissiveIntensity = 0.3;
};

const configureFugeHvid = (material: MeshStandardMaterial) => {
  material.color.setRGB(0.9, 0.9, 0.9); // Warm brown tone

  // Reflective metallic properties
  material.metalness = 0.9; // High metalness for steel reflection
  material.roughness = 0.3; // Medium roughness to create brushed steel effect

  // Optional: Slight emissive glow for warmth
  material.emissive.setRGB(0.1, 0.07, 0.04); // Subtle warm glow
  material.emissiveIntensity = 0.2;
};
