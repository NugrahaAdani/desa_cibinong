function preloadImage(src: string) {
  return new Promise<void>((resolve) => {
    const image = new window.Image();
    let isFinished = false;

    const finish = () => {
      if (isFinished) return;
      isFinished = true;
      image.decode().catch(() => undefined).then(() => resolve());
    };

    image.addEventListener("load", finish, { once: true });
    image.addEventListener("error", () => resolve(), { once: true });
    image.src = src;

    if (image.complete) finish();
  });
}

export function preloadPageImages() {
  const sources = Array.from(
    new Set(
      Array.from(document.images)
        .map((image) => image.currentSrc || image.src)
        .filter(Boolean),
    ),
  );

  return Promise.all(sources.map(preloadImage)).then(() => undefined);
}
