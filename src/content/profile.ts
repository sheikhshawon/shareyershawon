export type ProfileStat = {
  value: string;
  label: string;
};

export type ProfileContent = {
  role: string;
  headline: string;
  introduction: string;
  stats: ProfileStat[];
};

export const profileContent: ProfileContent = {
  role: "Web Designer & Developer",
  headline: "I build websites that turn visitors into customers.",
  introduction:
    "I help ambitious businesses shape clear digital experiences that feel thoughtful, load fast, and make it easier for the right people to take action.",
  stats: [
    { value: "4+", label: "Years Experience" },
    { value: "10+", label: "Projects" },
    { value: "CEO", label: "at Enif IT" },
  ],
};
