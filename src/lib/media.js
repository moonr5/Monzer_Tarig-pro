export function asMedia(item) {
  if (!item) return null;
  if (typeof item === "string") return { src: item, caption: "" };
  return { src: item.src, caption: item.caption ?? "" };
}

export function mediaList(images = []) {
  return images.map(asMedia).filter(Boolean);
}
