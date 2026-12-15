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

export const skills = [
  {
    category: "Programming Languages",
    items: ["Python", "R", "JavaScript", "TypeScript", "C/C++", "SQL", "MATLAB", "Java"],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      "TensorFlow",
      "PyTorch",
      "YOLO",
      "Scikit-learn",
      "OpenCV",
      "NumPy",
      "Pandas",
      "NLTK",
      "FastAPI",
    ],
  },
  {
    category: "Tools & Technologies",
    items: [
      "Postman",
      "Jupyter Notebook",
      "VS Code",
      "Docker",
      "Git/GitHub",
      "Roboflow",
      "Power BI",
      "Label Studio",
    ],
  },
];

export const credentials = [
  {
    title: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    detail: "Demonstrated proficiency in API testing and request workflows.",
    type: "API Fundamentals",
  },
  {
    title: "Certified Peer Reviewer",
    issuer: "Elsevier",
    detail: "Reviewed one scholarly journal manuscript.",
    type: "Peer Review",
  },
];

export const experience = [
  {
    role: "Associate Software Engineer",
    company: "Volmatica Tech",
    period: "August 2026 - Present",
    description: "Building software solutions and contributing to product development.",
  },
  {
    role: "Lab Engineer",
    company: "Air University",
    period: "August 2025 - August 2026",
    description: "Supporting laboratory instruction and hands-on technical learning.",
  },
  {
    role: "Junior Data Scientist",
    company: "OIRRC ",
    period: "November 2025 - February 2026",
    description:
      "Contributing to data-driven R&D projects in healthcare, focusing on ocular imaging. Built and evaluated deep learning models and deployed services to support various tools and applications within the institute.",
  },
  {
    role: "AI Intern",
    company: "Jantah Tech ",
    period: "July 2023 - September 2023",
    description:
      "Developed chatbots using Flask and SQLite for local datasets, enabling features such as appointment booking and patient query handling. Gained practical experience with Cloudinary, Git for version control, and Postman for API testing.",
  },
  {
    role: "Computer Vision Engineer & GenAI Intern",
    company: "Botmer International ",
    period: "April 2025 - June 2025",
    description:
      "Worked on an AI-powered application for visual scene understanding in industrial safety environments. Managed the end-to-end DL pipeline for real-time inference. Deployed models using FastAPI. Leveraged tools including Ultralytics YOLO, Roboflow, TensorBoard and OpenCV.",
  },
];
