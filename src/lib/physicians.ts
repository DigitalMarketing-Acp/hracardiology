// Verified against https://www.hracardiology.com/about (Nov 2026).
export interface Physician {
  id: string;
  name: string;
  short: string;
  role: string;
  photo: string;
  photoAlt: string;
  summary: string;
  bio: string[];
  credentials: string[];
}

export const physicians: Physician[] = [
  {
    id: "frazier",
    name: "David Frazier, M.D.",
    short: "Dr. Frazier",
    role: "Clinical Cardiac Electrophysiologist",
    photo: "/images/frazier.webp",
    photoAlt: "Portrait of David Frazier, M.D., a smiling clinical cardiac electrophysiologist with glasses, wearing a white coat and blue tie",
    summary:
      "Founder of Heart Rhythm Associates, with expertise in arrhythmia management, device implantation and complex ablation procedures.",
    bio: [
      "Dr. David Frazier is a board-certified Clinical Cardiac Electrophysiologist with over three decades of expertise in arrhythmia management, device implantation and complex ablation procedures. He specializes in all aspects of cardiac arrhythmias, syncope evaluation, dysautonomic syndromes and atrial fibrillation ablation.",
      "Dr. Frazier earned his Bachelor of Arts magna cum laude from Duke University, followed by his Doctor of Medicine from Duke University School of Medicine, where he was inducted into Alpha Omega Alpha. His postgraduate training included an internal medicine residency at Duke Medical Center, and cardiology and electrophysiology fellowships at Mayo Clinic.",
      "He conducted basic arrhythmia research at Duke Medical Center from 1985 to 1987 and has authored or co-authored peer-reviewed papers, abstracts and book chapters. Honors include the American Heart Association Research Scholarship, the Sandoz Basic Science Research Award, and finalist for the North American Society of Pacing and Electrophysiology Young Investigator Award.",
    ],
    credentials: [
      "Board certified in Internal Medicine, Cardiovascular Disease and Clinical Cardiac Electrophysiology",
      "Fellow of the American College of Cardiology and the Heart Rhythm Society",
      "Member of the American Medical Association and Alpha Omega Alpha",
    ],
  },
  {
    id: "harris",
    name: "Gregory S. Harris, M.D., Ph.D.",
    short: "Dr. Harris",
    role: "Clinical Cardiac Electrophysiologist & Director of Research",
    photo: "/images/harris.webp",
    photoAlt: "Portrait of Gregory S. Harris, M.D., Ph.D., a smiling clinical cardiac electrophysiologist with glasses and a beard, wearing a white coat",
    summary:
      "Joined the practice in July 2019, with expertise in arrhythmia management, device implantation and cardiovascular research.",
    bio: [
      "Dr. Gregory S. Harris is a board-certified Clinical Cardiac Electrophysiologist with extensive expertise in arrhythmia management, device implantation and cardiovascular research. He has served as Electrophysiologist and Director of Research at Heart Rhythm Associates in Greenville since July 2019.",
      "Dr. Harris earned a Bachelor of Science in Exercise and Sport Science from East Carolina University, a Master of Science in Exercise Physiology from Appalachian State University, and a Doctor of Philosophy in Physiology from East Carolina University, with a dissertation on the role of urotensin II in the pathophysiology of congestive heart failure. After a postdoctoral fellowship in Molecular and Cellular Physiology at the University of North Carolina at Chapel Hill, he completed his Doctor of Medicine at East Carolina University.",
      "He has authored or co-authored numerous publications in journals including Heart Rhythm, American Journal of Physiology and Journal of Cardiovascular Pharmacology, and has presented abstracts at the American College of Cardiology, the Heart Rhythm Society and the Federation of American Societies for Experimental Biology.",
    ],
    credentials: [
      "Board certified in Internal Medicine, Cardiovascular Medicine and Cardiac Electrophysiology",
      "Member of the Heart Rhythm Society, American College of Cardiology, American Heart Association and American Medical Association",
    ],
  },
];
