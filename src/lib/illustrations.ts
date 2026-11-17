export type ServiceIllustration = {
  src: string;
  alt: string;
  width: number;
  height: number;
  grayscale: boolean;
  fit: "cover" | "contain";
  tileClassName: string;
};

export const SERVICE_ILLUSTRATIONS: Record<string, ServiceIllustration> = {
  "web-development": {
    src: "/images/Ilustrasi Web Development.png",
    alt: "Ilustrasi Web Development — a PRUCOPHIN brand illustration of a web interface being assembled",
    width: 2048,
    height: 2048,
    grayscale: false,
    fit: "contain",
    tileClassName: "bg-deep-black",
  },
  "ui-ux-design": {
    src: "/images/Ilustrasi UI UX Design.png",
    alt: "Ilustrasi UI UX Design — a PRUCOPHIN brand illustration of a wireframe being drawn",
    width: 2048,
    height: 2048,
    grayscale: false,
    fit: "contain",
    tileClassName: "bg-deep-black",
  },
  "custom-software-development": {
    src: "/images/Ilustrasi Custom Software Development.png",
    alt: "Ilustrasi Custom Software Development — a PRUCOPHIN brand illustration of layered system blocks",
    width: 2048,
    height: 2048,
    grayscale: false,
    fit: "contain",
    tileClassName: "bg-deep-black",
  },
  "mobile-app-development": {
    src: "/images/Ilustrasi Mobile App Development.png",
    alt: "Ilustrasi Mobile App Development — a PRUCOPHIN brand illustration of a phone with an interface being laid out",
    width: 2048,
    height: 2048,
    grayscale: false,
    fit: "contain",
    tileClassName: "bg-deep-black",
  },
  "it-consulting": {
    src: "/images/Ilustrasi IT Consulting.png",
    alt: "Ilustrasi IT Consulting — a PRUCOPHIN brand illustration of a system being reviewed",
    width: 2048,
    height: 2048,
    grayscale: false,
    fit: "contain",
    tileClassName: "bg-deep-black",
  },
  "cloud-devops": {
    src: "/images/Ilustrasi Cloud dan DevOps.png",
    alt: "Ilustrasi Cloud dan DevOps — a PRUCOPHIN brand illustration of a deployment pipeline",
    width: 2048,
    height: 2048,
    grayscale: false,
    fit: "contain",
    tileClassName: "bg-deep-black",
  },
};
