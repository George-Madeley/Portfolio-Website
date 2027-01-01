import { StaticImageData } from "next/image";

/**
 * Loads an image from `src/images/archive`, with its size and a blurred preview.
 * @param name - Folder and file name without the extension, such as `pc-case/rear`
 */
export default async function getArchiveImage(
  name: string
): Promise<StaticImageData> {
  const image = await import(`~/images/archive/${name}.webp`);
  return image.default;
}
