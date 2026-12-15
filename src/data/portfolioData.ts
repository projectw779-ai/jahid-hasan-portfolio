export type GalleryCategory =
  | 'All'
  | 'My Personal Moments'
  | 'Daffodil International University'
  | 'Friends & Group Memories';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  width: number;
  height: number;
}

export interface EducationEntry {
  id: string;
  level: string;
  degree: string;
  institution: string;
  location: string;
  details: string;
  status: string;
}

export interface InterestItem {
  title: string;
  description: string;
  iconName:
    | 'Scale'
    | 'BookOpen'
    | 'Cpu'
    | 'Laptop'
    | 'MessageSquare'
    | 'PenTool'
    | 'ShieldCheck';
}

export const PERSONAL_INFO = {
  fullName: 'Md. Zahid Hasan',
  identity: 'An Aspiring Lawyer',
  university: 'Daffodil International University',
  department: 'Department of Law',
  degree: 'Bachelor of Laws (LL.B.)',
  semester: '5th Semester',
  homeDistrict: 'Dinajpur, Bangladesh',
  campusLocation: 'Ashulia, Savar, Bangladesh',
};

export const ABOUT_PARAGRAPHS = [
  'Assalamu Alaikum.',
  'My name is Md. Zahid Hasan. I am currently studying in the Department of Law at Daffodil International University, where I am in the fifth semester of my LL.B. program. I am passionate about learning legal concepts, understanding the justice system, and developing the professional skills required for a dedicated career in law.',
  'I am from Dinajpur, Bangladesh, and I consider myself a hardworking, honest, disciplined, and ambitious person. I enjoy learning new things, meeting new people, and gaining meaningful knowledge from diverse academic and life experiences.',
  'My interests include legal research, reading, technology, digital skills, communication, and content creation. I also enjoy explaining legal information in clear, accessible language so that ordinary people can easily understand their rights and responsibilities.',
  'My ultimate goal is to become a successful and respected lawyer and contribute positively to justice and society. My father, who is also a lawyer, is my greatest inspiration. I strongly believe that dedication, continuous learning, honesty, and hard work are the true keys to success.',
];

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'llb',
    level: 'Undergraduate',
    degree: 'Bachelor of Laws (LL.B.)',
    institution: 'Daffodil International University',
    location: 'Ashulia, Savar, Dhaka',
    details: 'Department of Law · Currently in 5th Semester',
    status: 'Ongoing',
  },
  {
    id: 'hsc',
    level: 'Higher Secondary (HSC)',
    degree: 'Higher Secondary Certificate — Science Group',
    institution: 'Cantonment Public School and College',
    location: 'Parbatipur, Dinajpur',
    details: 'Result: GPA 4.75',
    status: 'Completed',
  },
  {
    id: 'ssc',
    level: 'Secondary (SSC)',
    degree: 'Secondary School Certificate — Science Group',
    institution: 'A-Z Residential Model School',
    location: 'Chirirbandar, Dinajpur',
    details: 'Result: GPA 5.00',
    status: 'Completed',
  },
];

export const ACADEMIC_JOURNEY_NOTE =
  'I completed both my SSC and HSC in the Science group. Although my previous academic background was in Science, I chose Law because of my deep interest in justice, people’s rights, and the legal system of Bangladesh.';

export const LEARNING_EXPERIENCES = [
  {
    title: 'Parliamentary Observation & Academic Visit',
    subtitle: 'Department of Law · Daffodil International University',
    description:
      'Participated in the Department of Law academic visit "Inside Parliament: Exploring the Law Making Process" at the Jatiya Sangsad Bhaban to observe legislative procedures firsthand.',
  },
  {
    title: 'Legal Research & Constitutional Studies',
    subtitle: 'LL.B. Coursework · 1st–5th Semester',
    description:
      'Building a disciplined foundation in constitutional principles, statutory interpretation, legal writing, and case analysis across core Bangladeshi law subjects.',
  },
  {
    title: 'Legal Awareness & Clear Communication',
    subtitle: 'Independent Learning & Content Creation',
    description:
      'Practicing how to translate complex legal concepts into clear, everyday language so ordinary citizens can better understand their rights and responsibilities.',
  },
  {
    title: 'Digital Literacy & Academic Presentations',
    subtitle: 'Technology & Professional Development',
    description:
      'Combining legal study with digital tools, structured presentations, and effective communication skills to prepare for modern legal practice.',
  },
];

export const INTERESTS: InterestItem[] = [
  {
    title: 'Legal Research',
    description: 'Examining statutes, constitutional provisions, and legal principles of Bangladesh.',
    iconName: 'Scale',
  },
  {
    title: 'Reading',
    description: 'Continuous reading across jurisprudence, history, and civic affairs.',
    iconName: 'BookOpen',
  },
  {
    title: 'Technology',
    description: 'Following how modern technology supports legal research and access to justice.',
    iconName: 'Cpu',
  },
  {
    title: 'Digital Skills',
    description: 'Developing practical productivity, documentation, and digital communication skills.',
    iconName: 'Laptop',
  },
  {
    title: 'Communication',
    description: 'Strengthening clarity, active listening, and persuasive academic expression.',
    iconName: 'MessageSquare',
  },
  {
    title: 'Content Creation',
    description: 'Crafting structured educational materials on everyday legal topics.',
    iconName: 'PenTool',
  },
  {
    title: 'Legal Awareness',
    description: 'Sharing accessible legal information so people understand their rights and duties.',
    iconName: 'ShieldCheck',
  },
];

export const DREAMS_PARAGRAPHS = [
  'My dream is to become a successful and respected lawyer and contribute positively to justice and society.',
  'I want to develop strong legal knowledge, professional communication skills, research abilities, and practical understanding of the justice system.',
  'My father, who is also a lawyer, inspires me to pursue this profession with honesty, dedication, and responsibility.',
  'I believe continuous learning, discipline, integrity, and hard work are essential to achieving my goals.',
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'personal-parliament',
    src: './assets/aistudio/j1_2169964e.jpeg',
    alt: 'Md. Zahid Hasan in formal attire on the steps of Jatiya Sangsad Bhaban',
    caption: 'At the National Parliament Complex — dressed in formal legal attire during an academic visit.',
    category: 'My Personal Moments',
    width: 1200,
    height: 1600,
  },
  {
    id: 'personal-library',
    src: './assets/aistudio/j3_ad1adf6a.jpeg',
    alt: 'Md. Zahid Hasan standing inside the circular law and parliament library',
    caption: 'Inside the circular library surrounded by legislative volumes and reference archives.',
    category: 'My Personal Moments',
    width: 900,
    height: 1600,
  },
  {
    id: 'personal-formal',
    src: './assets/aistudio/j2_c3a61a15.jpeg',
    alt: 'Formal portrait of Md. Zahid Hasan wearing a black blazer and Daffodil International University ID lanyard',
    caption: 'Formal academic portrait representing the Department of Law, Daffodil International University.',
    category: 'My Personal Moments',
    width: 1200,
    height: 1600,
  },
  {
    id: 'personal-lawn',
    src: './assets/aistudio/jm_c35570cd.jpeg',
    alt: 'Md. Zahid Hasan outdoors on a green lawn in a charcoal blazer',
    caption: 'A bright afternoon outdoors in smart formal wear.',
    category: 'My Personal Moments',
    width: 1200,
    height: 1600,
  },
  {
    id: 'diu-campus-aerial',
    src: './assets/aistudio/u2_d66e30ff.jpeg',
    alt: 'Aerial panoramic view of Daffodil International University Smart City campus in Ashulia, Savar',
    caption: 'Daffodil International University — Daffodil Smart City campus in Ashulia, Savar.',
    category: 'Daffodil International University',
    width: 985,
    height: 523,
  },
  {
    id: 'diu-surroundings',
    src: './assets/aistudio/u1_00b9da8c.jpeg',
    alt: 'Scenic view overlooking greenery and campus surroundings at Ashulia',
    caption: 'View overlooking the greenery and surroundings around the university area in Ashulia.',
    category: 'Daffodil International University',
    width: 971,
    height: 975,
  },
  {
    id: 'group-parliament-banner',
    src: './assets/aistudio/gp_3_5a8a6663.jpeg',
    alt: 'Daffodil International University Department of Law students holding the Inside Parliament Academic Industry Visit banner',
    caption: 'Department of Law cohort during the "Inside Parliament: Exploring the Law Making Process" academic visit.',
    category: 'Friends & Group Memories',
    width: 1600,
    height: 740,
  },
  {
    id: 'group-lakeside',
    src: './assets/aistudio/gp2_2de5159b.jpeg',
    alt: 'Law classmates and faculty standing together by the lakeside in front of Jatiya Sangsad Bhaban',
    caption: 'With faculty members and fellow Law students beside the Parliament lakeside.',
    category: 'Friends & Group Memories',
    width: 1600,
    height: 740,
  },
  {
    id: 'group-courtyard',
    src: './assets/aistudio/gp1_5b25d0fa.jpeg',
    alt: 'Group photograph of Md. Zahid Hasan with Department of Law classmates and teachers in formal suits',
    caption: 'Classmates and respected faculty gathered together during our Department of Law academic tour.',
    category: 'Friends & Group Memories',
    width: 1600,
    height: 1200,
  },
];

export const CONTACT_DETAILS = {
  emailLabel: 'Email Address',
  email: 'zahid242-26-042@diu.edu.bd',
  facebookLabel: 'Facebook Profile',
  facebookUrl: 'https://www.facebook.com/share/1PGouG81vD/',
  facebookDisplay: 'facebook.com/share/1PGouG81vD',
};
