// Service content adapted from the existing hracardiology.com pages.
// Outcome language ("life-saving", "cure", "clinically proven", "high success rate")
// was deliberately softened. All clinical copy needs physician sign-off before launch.

export type ServiceIcon = "afib" | "ep" | "icm" | "icd" | "pacemaker" | "palpitation" | "svt" | "watchman";

export interface Service {
  slug: string; // preserves existing URL: /<slug>
  title: string;
  icon: ServiceIcon;
  image: string;
  imageAlt: string;
  short: string;
  tagline: string;
  seoDescription: string;
  overview: string[];
  reasonsTitle: string;
  reasons: string[];
  expectTitle: string;
  expectIntro?: string;
  expect: string[];
  optionsTitle: string;
  options: { name: string; desc: string }[];
  faqs: { q: string; a: string }[];
  living?: string;
}

const visit =
  "Your first visit begins with a conversation about your symptoms, health history and daily routine. Your specialist may recommend tests and will explain the findings and your options in plain language.";

export const services: Service[] = [
  {
    slug: "atrial-fibrillation-and-flutter",
    title: "Atrial Fibrillation and Flutter",
    icon: "afib",
    image: "/images/afib.webp",
    imageAlt: "Cardiologist reviewing heart rhythm results with a patient",
    short: "Evaluation and treatment for irregular rhythms of the heart's upper chambers.",
    tagline: "Evaluation and treatment for common irregular heart rhythms.",
    seoDescription:
      "Evaluation and treatment options for atrial fibrillation and atrial flutter from the electrophysiology specialists at Heart Rhythm Associates in Greenville, NC.",
    overview: [
      "Atrial fibrillation (AFib) is the most common type of abnormal heart rhythm. It is caused by chaotic electrical signals in the upper chambers of the heart, which disrupts the heart's normal pumping action. If left untreated, it can raise the risk of stroke, heart failure and other complications.",
      "Atrial flutter is a closely related condition in which the electrical activity is more organized, creating a rapid but regular rhythm. Both conditions affect the upper chambers and can cause similar symptoms, so they are often evaluated and treated in similar ways.",
    ],
    reasonsTitle: "Common symptoms",
    reasons: [
      "Heart palpitations or fluttering",
      "Shortness of breath",
      "Fatigue or weakness",
      "Dizziness or lightheadedness",
      "Chest discomfort or pressure",
      "Reduced ability to exercise",
      "No symptoms at all. Some people have AFib without noticing it.",
    ],
    expectTitle: "What to expect at your evaluation",
    expectIntro: visit,
    expect: [
      "An ECG (EKG) records the heart's electrical pattern.",
      "A Holter monitor, worn at home, records the rhythm continuously for 24–48 hours.",
      "An event monitor can track the rhythm during symptoms over weeks or months.",
      "An echocardiogram uses ultrasound to look at the heart's structure and pumping function.",
    ],
    optionsTitle: "Treatment options your specialist may discuss",
    options: [
      { name: "Medications", desc: "Rate-control drugs, antiarrhythmics and blood thinners, chosen for your individual risk profile." },
      { name: "Electrical cardioversion", desc: "A procedure used to help restore a normal heart rhythm." },
      { name: "Catheter ablation", desc: "A catheter-based procedure that targets tissue involved in the abnormal electrical signals." },
      { name: "Implantable devices", desc: "Devices that may be considered in certain situations, tailored to each patient." },
    ],
    faqs: [
      { q: "What raises the risk of AFib?", a: "Risk factors include high blood pressure, coronary artery disease, heart valve disorders, thyroid disease, obesity, diabetes, sleep apnea, heavy alcohol use and age. Risk increases significantly after age 60." },
      { q: "Can I have AFib without symptoms?", a: "Yes. Some people have no symptoms, while others notice palpitations, tiredness or shortness of breath. A rhythm test is the way to find out." },
      { q: "Do lifestyle habits matter?", a: "They can. Regular physical activity, a heart-healthy diet, limiting alcohol and managing stress are commonly recommended alongside medical care. Your specialist will advise what is right for you." },
    ],
    living:
      "Many people live active lives while managing these conditions. Your care plan may combine medical therapy with healthy lifestyle habits and regular follow-up.",
  },
  {
    slug: "clinical-cardiac-electrophysiology",
    title: "Clinical Cardiac Electrophysiology",
    icon: "ep",
    image: "/images/ep.webp",
    imageAlt: "Doctor discussing heart rhythm care with a patient",
    short: "Specialized diagnosis and therapy for the heart's electrical system.",
    tagline: "Specialized diagnosis and treatment of heart rhythm disorders.",
    seoDescription:
      "Clinical cardiac electrophysiology in Greenville, NC: diagnosis and treatment of heart rhythm disorders by board-certified electrophysiologists at Heart Rhythm Associates.",
    overview: [
      "Clinical cardiac electrophysiology is a subspecialty of cardiology focused on understanding, diagnosing and treating problems with the heart's electrical system. Electrophysiologists are specialists who use advanced techniques to evaluate abnormal heart rhythms and recommend targeted therapies.",
      "Electrophysiology plays a role in managing many rhythm conditions, including atrial fibrillation, atrial flutter, ventricular tachycardia, supraventricular tachycardia (SVT), heart block and bradycardia (a slow heart rate).",
    ],
    reasonsTitle: "When to see an electrophysiologist",
    reasons: [
      "Heart palpitations or a racing heart",
      "Unexplained dizziness or lightheadedness",
      "Fainting or near-fainting episodes",
      "Unexplained shortness of breath",
      "Chest pain or discomfort",
      "A prior history of a heart rhythm disorder",
    ],
    expectTitle: "How rhythm disorders are evaluated",
    expectIntro: visit,
    expect: [
      "An electrocardiogram (ECG) records electrical activity to look for rhythm problems.",
      "A Holter monitor is a wearable recorder that tracks the rhythm for 24–48 hours.",
      "An implantable loop recorder provides long-term monitoring for rare or unexplained events.",
      "An electrophysiology (EP) study is a catheter-based procedure that maps and evaluates the heart's electrical system.",
    ],
    optionsTitle: "Treatment options your specialist may discuss",
    options: [
      { name: "Medications", desc: "Antiarrhythmics, rate-control drugs and blood thinners to manage rhythm and help prevent stroke." },
      { name: "Catheter ablation", desc: "A procedure that treats the tissue causing abnormal electrical signals." },
      { name: "Pacemaker", desc: "An implanted device that supports a heart that beats too slowly." },
      { name: "ICD", desc: "An implantable cardioverter defibrillator, used to treat dangerous fast rhythms." },
      { name: "Cardioversion", desc: "An electrical shock or medication used to help restore a normal rhythm." },
    ],
    faqs: [
      { q: "Do I need a referral?", a: "Referral requirements can vary. Please call our office at 252-317-3030 and our team can tell you what to bring or arrange." },
      { q: "What should I bring to my visit?", a: "A list of your medications, any prior heart test results and a note of when your symptoms happen can all help your specialist." },
      { q: "What is an EP study?", a: "An EP study is a catheter-based test that maps the heart's electrical system to help find the source of a rhythm problem. Your specialist will explain whether it is appropriate for you." },
    ],
    living:
      "Our team works with each patient to develop a personalized plan that can combine medical therapy, procedural care and ongoing monitoring.",
  },
  {
    slug: "implantable-cardiac-monitor",
    title: "Implantable Cardiac Monitor",
    icon: "icm",
    image: "/images/icm.webp",
    imageAlt: "Doctor reviewing heart monitoring information with a patient",
    short: "Long-term monitoring to detect and record infrequent heart rhythm events.",
    tagline: "Long-term, continuous rhythm monitoring for unexplained symptoms.",
    seoDescription:
      "Implantable cardiac monitor (loop recorder) evaluation at Heart Rhythm Associates in Greenville, NC, for unexplained fainting, palpitations and suspected arrhythmias.",
    overview: [
      "An implantable cardiac monitor (ICM), also called a loop recorder, is a small device placed just beneath the skin of the chest. It records the heart's electrical activity over a long period, which can help capture rare or infrequent rhythm events that short-term tests may miss.",
      "The device can send data wirelessly to your care team for remote review.",
    ],
    reasonsTitle: "Reasons your specialist may suggest an ICM",
    reasons: [
      "Unexplained fainting (syncope)",
      "Recurrent dizziness or lightheadedness",
      "Unexplained heart palpitations",
      "Stroke without a clear cause (cryptogenic stroke)",
      "Suspected but undetected atrial fibrillation",
      "Monitoring after a cardiac event",
    ],
    expectTitle: "What to expect",
    expectIntro: "Placement is described as a brief outpatient procedure. Your care team will explain the details for your situation.",
    expect: [
      "A small area of the chest is numbed with local anesthesia.",
      "A tiny incision is made and the monitor is inserted just beneath the skin.",
      "The incision is closed. Your care team will tell you how to care for the area.",
      "The device records and sends data to your care team. You may be given a handheld activator to mark symptoms when they occur.",
    ],
    optionsTitle: "What the monitor offers",
    options: [
      { name: "Long-term monitoring", desc: "Records over months or even years to capture infrequent events." },
      { name: "Wireless transmission", desc: "Data can be sent to your care team without an office visit." },
      { name: "Discreet design", desc: "A small device that sits under the skin and needs no charging or manual operation." },
    ],
    faqs: [
      { q: "Will the monitor affect my daily activities?", a: "The device is internal and is not intended to get in the way of everyday activities. Your care team will give you guidance specific to you." },
      { q: "Is it MRI compatible?", a: "Many modern implantable monitors are MRI-conditional. Your care team will confirm compatibility for your specific device." },
      { q: "How long does the battery last?", a: "This depends on the device model. Your care team will explain what to expect for yours." },
      { q: "How is the monitor removed?", a: "When monitoring is complete or a diagnosis is made, the device can be removed in a brief outpatient procedure." },
    ],
    living:
      "The device sits quietly under the skin and does not require charging. Your care team uses the recorded information to relate your symptoms to your heart rhythm.",
  },
  {
    slug: "icd-implantation",
    title: "ICD Implantation",
    icon: "icd",
    image: "/images/icd.webp",
    imageAlt: "Cardiologist speaking with a patient about a heart device",
    short: "An implanted device that monitors for, and treats, dangerous fast heart rhythms.",
    tagline: "Implantable defibrillator technology for people at risk of dangerous rhythms.",
    seoDescription:
      "ICD (implantable cardioverter defibrillator) evaluation and implantation at Heart Rhythm Associates, Greenville, NC.",
    overview: [
      "An implantable cardioverter defibrillator (ICD) is a small device placed in the chest to monitor and treat dangerous heart rhythms. It continuously tracks the heartbeat and can deliver treatment, including an electrical shock, when it detects a very fast or irregular rhythm such as ventricular tachycardia or ventricular fibrillation. These rhythms can lead to sudden cardiac arrest.",
    ],
    reasonsTitle: "Reasons your specialist may consider an ICD",
    reasons: [
      "Ventricular tachycardia (VT)",
      "Ventricular fibrillation (VF)",
      "Prior sudden cardiac arrest",
      "Heart failure with a low ejection fraction",
      "Hypertrophic cardiomyopathy",
      "Inherited heart rhythm disorders",
    ],
    expectTitle: "What to expect during implantation",
    expectIntro: "The procedure is typically performed under light sedation and takes one to two hours. Your team will explain what applies to you.",
    expect: [
      "The chest area is cleaned and numbed, and light sedation is given.",
      "Thin, flexible wires (leads) are guided through a vein into the heart using X-ray imaging.",
      "The device is placed in a small pocket beneath the skin below the collarbone and connected to the leads.",
      "The device is tested before the incision is closed.",
      "Many patients go home within one to two days. Your team will advise on recovery and activity.",
    ],
    optionsTitle: "What an ICD can do",
    options: [
      { name: "Continuous monitoring", desc: "Tracks the heart rhythm around the clock and responds automatically when needed." },
      { name: "Pacing capability", desc: "Many ICDs can also work as a pacemaker for slow rhythms." },
      { name: "Remote follow-up", desc: "Can send data wirelessly to your care team between visits." },
    ],
    faqs: [
      { q: "Will an ICD affect my daily activities?", a: "Your doctor will give you specific guidance, including any activities to avoid, such as contact sports or certain heavy machinery." },
      { q: "What does it feel like if the ICD delivers a shock?", a: "A shock is often described as a sudden, strong thump in the chest. It is brief. Contact your care team after any shock, and call 911 if you feel unwell afterward." },
      { q: "Is an ICD MRI compatible?", a: "Many newer ICD models are MRI-conditional. Your cardiologist will confirm compatibility for your device." },
      { q: "What happens when the battery runs low?", a: "Battery life depends on the device and how often it is used. When it nears its end, the device is replaced in a routine procedure, and the leads are usually kept in place." },
    ],
    living:
      "Regular follow-up lets your care team review device data, check the battery and adjust settings as needed.",
  },
  {
    slug: "pacemaker-implantation",
    title: "Pacemaker Implantation",
    icon: "pacemaker",
    image: "/images/pacemaker.webp",
    imageAlt: "Doctor and patient discussing treatment for a slow heart rhythm",
    short: "A small device that helps regulate slow or irregular heartbeats.",
    tagline: "A small, reliable device that supports a slow or irregular heartbeat.",
    seoDescription:
      "Pacemaker evaluation and implantation for slow or irregular heart rhythms at Heart Rhythm Associates in Greenville, NC.",
    overview: [
      "A pacemaker is a small electronic device implanted under the skin of the chest to help regulate the heartbeat. It connects to the heart through one or more thin, flexible wires called leads. When it detects that the heart is beating too slowly or irregularly, it sends small electrical signals to prompt the heart to beat at an appropriate rate.",
    ],
    reasonsTitle: "Reasons your specialist may consider a pacemaker",
    reasons: [
      "Bradycardia (slow heart rate)",
      "Heart block (a delay in the electrical signal)",
      "Sick sinus syndrome",
      "Fainting caused by slow rhythms",
      "Heart failure that may need CRT pacing",
      "Symptoms after certain cardiac procedures",
    ],
    expectTitle: "What to expect during implantation",
    expectIntro: "The procedure is typically performed under local anesthesia with mild sedation and takes one to two hours.",
    expect: [
      "The chest area is cleaned and numbed. Mild sedation keeps you comfortable.",
      "One or more leads are guided through a vein beneath the collarbone and positioned in the heart using X-ray imaging.",
      "The pacemaker is placed in a small pocket just under the skin below the collarbone and connected to the leads.",
      "The device is programmed and tested before the incision is closed.",
      "Many patients go home the next day. Your team will explain recovery and activity guidance.",
    ],
    optionsTitle: "What a pacemaker can do",
    options: [
      { name: "Supports the heart rhythm", desc: "Helps address symptoms such as fatigue, dizziness and fainting caused by a slow heart rate." },
      { name: "Works around the clock", desc: "Continuously monitors and supports the rhythm day and night." },
      { name: "Remote monitoring", desc: "Can send device data to your care team between office visits." },
    ],
    faqs: [
      { q: "Will a pacemaker affect my daily activities?", a: "Your doctor will advise you on activity and on caution around certain strong electromagnetic fields. Your care team will give guidance for your situation." },
      { q: "Can I use a cell phone or microwave?", a: "Modern pacemakers are well shielded. A common recommendation is to keep a cell phone at least 6 inches from the device and not carry it in a pocket directly over it." },
      { q: "Is a pacemaker MRI compatible?", a: "Many newer models are MRI-conditional. Your cardiologist will confirm before any imaging." },
      { q: "What happens when the battery runs low?", a: "The pacemaker generator is replaced in a brief outpatient procedure. The existing leads are typically left in place and reconnected." },
    ],
    living:
      "A pacemaker sits quietly beneath the skin and needs no manual operation or charging. Routine follow-up lets your care team check the battery, review stored rhythm data and adjust settings.",
  },
  {
    slug: "palpitation-management",
    title: "Palpitation Management",
    icon: "palpitation",
    image: "/images/palpitation.webp",
    imageAlt: "Patient and doctor talking about heart palpitations",
    short: "Care to find and address the cause of pounding, fluttering or skipped beats.",
    tagline: "Evaluation for irregular, racing or skipping heartbeats.",
    seoDescription:
      "Palpitation evaluation and management at Heart Rhythm Associates in Greenville, NC. Find out what may be causing a racing, fluttering or skipping heartbeat.",
    overview: [
      "Heart palpitations are sensations that your heart is pounding, fluttering, racing or skipping beats. They can be felt in the chest, throat or neck and may last seconds or minutes. They are often harmless and can be triggered by everyday factors such as stress or caffeine, but sometimes they signal a heart rhythm disorder that needs evaluation.",
      "Common causes include stress or anxiety, caffeine, alcohol or stimulants, atrial fibrillation or flutter, supraventricular tachycardia (SVT), premature ventricular contractions (PVCs), and thyroid disorders or anemia.",
    ],
    reasonsTitle: "Seek an evaluation if palpitations come with",
    reasons: [
      "Dizziness or lightheadedness",
      "Chest pain or tightness",
      "Shortness of breath",
      "Fainting or near-fainting episodes",
      "Palpitations that are frequent or prolonged",
      "A family history of heart rhythm disorders",
    ],
    expectTitle: "How palpitations are evaluated",
    expectIntro: visit,
    expect: [
      "A medical history and physical exam to understand your symptoms and risk factors.",
      "A resting ECG to capture the heart's electrical activity at the time of your visit.",
      "A Holter or event monitor, worn from 24 hours up to 30 days, to record the rhythm during daily life.",
      "For infrequent episodes, an implantable cardiac monitor (loop recorder) may be discussed.",
      "Additional tests, such as an echocardiogram or blood work, if another cause is suspected.",
    ],
    optionsTitle: "Options your specialist may discuss",
    options: [
      { name: "Lifestyle changes", desc: "Reducing triggers such as caffeine, alcohol, stress and poor sleep." },
      { name: "Medications", desc: "Beta-blockers or antiarrhythmic drugs to help control abnormal rhythms." },
      { name: "Catheter ablation", desc: "A minimally invasive procedure that treats the source of certain abnormal electrical signals." },
      { name: "Implanted devices", desc: "Pacemakers or ICDs when palpitations are caused by a serious rhythm disorder." },
    ],
    faqs: [
      { q: "Are palpitations always a sign of heart disease?", a: "No. Many are caused by stress, dehydration or caffeine. Palpitations that are frequent, prolonged or come with other symptoms should be evaluated." },
      { q: "What should I do when I feel palpitations?", a: "Note the time, how long it lasted and any other symptoms. If you have a monitor, activate it. Seek emergency care for chest pain, fainting or severe shortness of breath." },
      { q: "How long does a diagnosis take?", a: "It depends on how often episodes occur. A resting ECG gives immediate information, while wearable monitors may be worn for days to weeks to catch infrequent episodes." },
    ],
    living:
      "Simple habits such as limiting caffeine, managing stress, staying hydrated and getting enough sleep are often part of a plan alongside any medical care.",
  },
  {
    slug: "supraventricular-tachycardia-svt",
    title: "Supraventricular Tachycardia (SVT)",
    icon: "svt",
    image: "/images/svt.webp",
    imageAlt: "Doctor explaining a fast heart rhythm to a patient",
    short: "Evaluation and treatment of rapid heartbeats that start above the ventricles.",
    tagline: "Evaluation and treatment of fast rhythms that begin in the upper chambers.",
    seoDescription:
      "Supraventricular tachycardia (SVT) diagnosis and treatment options from electrophysiology specialists at Heart Rhythm Associates in Greenville, NC.",
    overview: [
      "Supraventricular tachycardia (SVT) is an abnormal heart rhythm that starts in the upper chambers of the heart. It causes the heart to suddenly beat faster than normal, often without warning. Episodes can begin and end abruptly and may last from seconds to several hours.",
      "SVT is not always dangerous, but frequent or prolonged episodes can interfere with daily life and may call for specialized care. It is most often caused by abnormal electrical circuits, which may be present from birth or develop over time.",
    ],
    reasonsTitle: "Common symptoms",
    reasons: [
      "A sudden rapid or pounding heartbeat",
      "Palpitations or fluttering in the chest",
      "Shortness of breath",
      "Dizziness or lightheadedness",
      "Fatigue or weakness",
      "Chest discomfort or fainting",
    ],
    expectTitle: "How SVT is evaluated",
    expectIntro: visit,
    expect: [
      "An ECG captures the heart's rhythm and may show characteristic SVT patterns.",
      "A Holter or event monitor, worn from 24 hours to 30 days, can detect episodes that come and go.",
      "An electrophysiology (EP) study maps abnormal electrical pathways and helps identify the type of SVT.",
    ],
    optionsTitle: "Treatment options your specialist may discuss",
    options: [
      { name: "Vagal maneuvers", desc: "Techniques such as bearing down that may help slow the heart rate during an episode." },
      { name: "Medication therapy", desc: "Beta-blockers, calcium channel blockers or antiarrhythmic drugs to control the heart rate or help prevent episodes." },
      { name: "Cardioversion", desc: "A controlled electrical shock used in some cases to reset the heart rhythm." },
      { name: "Catheter ablation", desc: "A minimally invasive procedure that targets the abnormal pathway causing SVT." },
    ],
    faqs: [
      { q: "Is SVT dangerous?", a: "It is often not life-threatening in otherwise healthy people, but frequent or prolonged episodes can affect quality of life. An electrophysiologist can assess your individual situation." },
      { q: "What should I do during an episode?", a: "Your doctor may teach you vagal maneuvers such as bearing down. If an episode does not stop, or comes with chest pain, fainting or severe shortness of breath, seek emergency care." },
      { q: "Will I need medication forever?", a: "Not necessarily. Treatment depends on the type and frequency of SVT, your overall health and your preferences. Your specialist will review the options with you." },
    ],
    living:
      "Treatment decisions are based on the type and severity of SVT, how often episodes occur, your overall heart health and your preferences.",
  },
  {
    slug: "watchman-device",
    title: "Watchman Device",
    icon: "watchman",
    image: "/images/watchman.webp",
    imageAlt: "Doctor discussing stroke risk reduction with a patient",
    short: "A one-time implant that closes off the left atrial appendage to reduce stroke risk in AFib.",
    tagline: "A stroke-risk reduction option for some people with atrial fibrillation.",
    seoDescription:
      "Learn about the Watchman left atrial appendage closure device for people with non-valvular atrial fibrillation at Heart Rhythm Associates in Greenville, NC.",
    overview: [
      "The Watchman device is a small, permanent implant designed to reduce the risk of stroke in some people with non-valvular atrial fibrillation (AFib). In people with AFib, most stroke-causing blood clots are thought to form in a small pouch of the heart called the left atrial appendage (LAA).",
      "The device is placed to seal off this pouch so clots are less likely to escape into the bloodstream. It may be an option for people who need stroke protection but have difficulty with long-term blood thinners.",
    ],
    reasonsTitle: "Who your specialist may consider for evaluation",
    reasons: [
      "People with non-valvular atrial fibrillation",
      "People recommended for blood thinners who have difficulty tolerating them",
      "People who have had bleeding complications on anticoagulants",
      "People at higher risk of falls or injury",
      "People whose lifestyle makes blood thinners difficult",
      "People who prefer a one-time procedure over daily medication",
    ],
    expectTitle: "What to expect during the procedure",
    expectIntro: "The procedure is catheter-based and does not require open-heart surgery. Your care team will explain the details and any preparation.",
    expect: [
      "It is typically performed under general anesthesia in a hospital cardiac catheterization lab and takes about an hour.",
      "A thin, flexible catheter is inserted through a vein in the upper leg and guided to the heart with real-time imaging.",
      "The catheter crosses the septum between the heart's upper chambers to reach the left atrial appendage.",
      "The device is placed to seal the opening of the appendage.",
      "Many patients go home the following day. Heart tissue gradually grows over the device, and follow-up imaging checks that it has sealed.",
    ],
    optionsTitle: "Points your specialist may review with you",
    options: [
      { name: "Stroke risk reduction", desc: "Studies have compared the device with warfarin for eligible patients. Your specialist will discuss what applies to you." },
      { name: "One-time procedure", desc: "A single implant rather than daily medication." },
      { name: "Temporary blood thinner", desc: "A blood thinner is usually taken for a period after the procedure. Your care team will decide how long." },
    ],
    faqs: [
      { q: "How does it compare to blood thinners?", a: "Clinical studies have compared the device with warfarin for stroke prevention in eligible AFib patients. Whether it is right for you depends on your health history, which your specialist will review." },
      { q: "Will I need blood thinners afterward?", a: "Usually for a limited time while heart tissue grows over the device. Follow-up imaging confirms closure, and your care team will tell you when medication can change." },
      { q: "Is the device MRI compatible?", a: "It is MRI-conditional, meaning MRI can be done under specified conditions. Your care team will advise before any imaging." },
      { q: "What is recovery like?", a: "Many patients stay one night in the hospital. Your team will tell you when to resume normal and strenuous activity and will schedule follow-up appointments." },
    ],
    living:
      "Once closure is confirmed by imaging, the device is permanent and needs no charging or maintenance. Regular follow-up helps monitor your heart rhythm and overall cardiac health.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
