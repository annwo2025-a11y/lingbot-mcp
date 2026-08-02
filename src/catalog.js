export const PLATFORM = {
  name: "Lingbot Video",
  description:
    "An independent AI creation and discovery platform for generating images and exploring emerging video models.",
  website: "https://lingbot.pro/",
  createUrl: "https://lingbot.pro/create",
};

export const MODELS = [
  {
    name: "Lingbot Image",
    task: "Text/Image to Image",
    provider: "Lingbot",
    status: "available",
  },
  {
    name: "Nano Banana 2",
    task: "Text to Image",
    provider: "Google",
    status: "coming_soon",
  },
  {
    name: "Seedream 5 Pro",
    task: "Text to Image",
    provider: "ByteDance",
    status: "coming_soon",
  },
  {
    name: "Seedance 2.0 / Mini",
    task: "Text/Image to Video",
    provider: "ByteDance",
    status: "coming_soon",
  },
];

export function listModels(status = "all") {
  if (status === "all") return MODELS;
  return MODELS.filter((model) => model.status === status);
}

export function getCreationLink(mode) {
  const suffix = mode === "video" ? "?mode=video" : "";
  return `${PLATFORM.createUrl}${suffix}`;
}
