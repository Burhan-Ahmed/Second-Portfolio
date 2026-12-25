export const projects = [
  {
    title: "SWiM3 Waste Mapping",
    category: "Dataset · Computer vision",
    description:
      "A 6,429-image waste dataset with 25,234 annotations, built for intelligent solid-waste mapping.",
    image: "/Projects/sample1.png",
    imageAlt: "Plastic waste detected and measured in a real-world scene",
    technologies: ["6,429 images", "YOLO annotations", "Roboflow"],
    href: "https://github.com/Burhan-Ahmed/SWiM3-Dataset",
  },
  {
    title: "Smart Waste Classification",
    category: "Computer vision · Edge AI",
    description:
      "A YOLO-based detector for plastic, paper, and metal, tested on live video with camera calibration for real-world measurements.",
    visual: {
      variant: "waste",
      label: "Smart waste classification for plastic, paper, and metal",
      title: "Waste detection",
      items: ["Plastic", "Paper", "Metal"],
    },
    technologies: ["YOLO", "OpenCV", "Real-time video"],
    href: "https://github.com/Burhan-Ahmed/GreenBot-ML-Model",
  },
  {
    title: "DimensionX: Object Measurement",
    category: "Computer vision",
    description:
      "A U-Net segmentation and measurement pipeline using OpenCV camera calibration and image undistortion to estimate real-world object dimensions.",
    image: "/Projects/sample5.jfif",
    imageAlt: "DimensionX measuring an object against a camera calibration board",
    technologies: ["U-Net", "OpenCV", "Camera calibration"],
    href: "https://github.com/Burhan-Ahmed/DimensionX",
  },
  {
    title: "Radiomic Feature Fusion for Lung Disease Classification Using Machine Learning Algorithms",
    category: "Medical imaging · Machine learning",
    description:
      "A lung-disease classification workflow combining radiomic feature engineering, extraction, selection, and fusion, with MLflow tracking and SHAP explainability.",
    visual: {
      variant: "radiomics",
      label: "Radiomic feature analysis and explainable machine learning",
      title: "Radiomic workflow",
      items: ["Feature fusion", "MLflow", "SHAP"],
    },
    technologies: ["Radiomics", "MLflow", "SHAP"],
    href: "https://github.com/Burhan-Ahmed/Radiomic-Feature-Fusion-for-Lung-Disease-Classification",
  },
  {
    title: "SageCare: Spaceflight Health & Nutrition",
    category: "Health tech · Nutrition",
    description:
      "A spaceflight-inspired dashboard with four views, a UTC mission clock, crew switching, hydration and mood check-ins, and reminder chimes. Supports nutrient-aware meal logging, profile-based nutrition estimates, and weekly/monthly inline-SVG charts.",
    visual: {
      variant: "health",
      label: "Spaceflight health dashboard for crew wellness and nutrition",
      title: "Crew wellness",
      items: ["Hydration", "Nutrition", "Monitoring"],
    },
    technologies: ["Next.js 16", "React 19", "TypeScript", "Supabase"],
    href: "https://github.com/Space-Spider-Team/Space-Spider",
  },
  {
    title: "League of Legends Website",
    category: "Web Development",
    description:
      "A League of Legends-inspired landing page built with React, Vite, and Tailwind CSS.",
    image: "/Projects/sample3.png",
    imageAlt: "League of Legends-inspired website landing page",
    technologies: ["React", "Vite", "Tailwind CSS"],
    href: "https://github.com/Burhan-Ahmed/League-of-Legends-Website",
  },
];
