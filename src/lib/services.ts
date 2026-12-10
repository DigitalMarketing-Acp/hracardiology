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
  seoTitle?: string; // overrides the page <title>; falls back to `title`
  seoDescription: string;
  overview: string[];
  reasonsTitle: string;
  reasonsIntro?: string[];
  reasons: string[];
  reasonsOutro?: string;
  expectTitle: string;
  expectIntro?: string;
  expect: (string | { name: string; desc: string })[];
  expectOutro?: string;
  optionsTitle: string;
  optionsIntro?: string;
  options: { name: string; desc: string; links?: { label: string; to: string }[] }[];
  optionsOutro?: string;
  faqs: { q: string; a: string }[];
  living?: string | string[];
  related?: { label: string; to: string }[]; // internal links shown in the Ongoing Care box
  disclaimer?: string;
  ctaTitle?: string;
  ctaText?: string;
}

const visit =
  "Your first visit begins with a conversation about your symptoms, health history and daily routine. Your specialist may recommend tests and will explain the findings and your options in plain language.";

export const services: Service[] = [
  {
    slug: "atrial-fibrillation-and-flutter",
    title: "Atrial Fibrillation and Flutter",
    icon: "afib",
    image: "/images/afib.webp",
    imageAlt: "Physician in a white coat with a stethoscope holding a printed ECG heart rhythm strip",
    short: "Evaluation and treatment options for irregular heart rhythms involving the heart's upper chambers.",
    tagline:
      "Specialized evaluation and personalized treatment options for atrial fibrillation, atrial flutter and other irregular heart rhythms in Greenville, NC.",
    seoTitle: "Atrial Fibrillation Treatment in Greenville, NC | HRA",
    seoDescription:
      "Looking for AFib treatment in Greenville, NC? Heart Rhythm Associates offers specialized evaluation and treatment options for atrial fibrillation and irregular heart rhythms.",
    overview: [
      "Atrial fibrillation (AFib) is a common heart rhythm disorder that occurs when the electrical signals in the upper chambers of the heart become irregular. This can cause the heart to beat too quickly or inconsistently, affecting its normal rhythm and efficiency.",
      "Atrial flutter is a related condition that causes the upper chambers of the heart to beat rapidly, often in a more organized pattern. Both conditions may cause similar symptoms and require appropriate evaluation and management.",
      "At Heart Rhythm Associates, we provide specialized evaluation and care, including irregular heartbeat treatment, for patients with atrial fibrillation and flutter. Our approach focuses on understanding each patient's symptoms, assessing individual risk factors and discussing appropriate treatment options.",
      "If you are looking for atrial fibrillation treatment in Greenville, NC, our team can help you understand your condition and explore available care options.",
    ],
    reasonsTitle: "Common Symptoms",
    reasonsIntro: [
      "Atrial fibrillation and flutter can affect people differently. Some individuals experience noticeable symptoms, while others may have no symptoms at all.",
      "Common symptoms include:",
    ],
    reasons: [
      "Heart palpitations or a fluttering heartbeat",
      "Shortness of breath",
      "Fatigue or unusual weakness",
      "Dizziness or lightheadedness",
      "Chest discomfort or pressure",
      "Reduced ability to exercise",
      "Episodes of rapid or irregular heartbeat",
    ],
    reasonsOutro:
      "Some people have AFib without noticing any symptoms. Regular medical evaluation can help identify rhythm abnormalities and determine whether further testing is needed.",
    expectTitle: "What to Expect at Your Evaluation",
    expectIntro:
      "Your first visit begins with a discussion about your symptoms, medical history, medications and daily routine. Your specialist may recommend diagnostic tests to evaluate your heart rhythm and understand your individual condition.",
    expect: [
      { name: "Electrocardiogram (ECG/EKG)", desc: "An ECG records the electrical activity of your heart and helps identify irregular rhythms, including atrial fibrillation." },
      { name: "Holter Monitoring", desc: "A Holter monitor is a wearable device that continuously records your heart rhythm, typically over 24–48 hours, to identify rhythm changes during everyday activities." },
      { name: "Event Monitoring", desc: "An event monitor records heart rhythm over an extended period and may help identify irregular heartbeats that occur occasionally or during specific symptoms." },
      { name: "Echocardiogram", desc: "An echocardiogram uses ultrasound to create images of your heart. It helps evaluate the heart's structure, chambers and pumping function." },
    ],
    expectOutro: "Your specialist will determine which tests are appropriate based on your symptoms and medical history.",
    optionsTitle: "Treatment Options Your Specialist May Discuss",
    optionsIntro:
      "AFib treatment in Greenville, NC depends on your symptoms, heart health, medical history and individual risk factors. Your specialist may discuss different approaches to help manage your heart rhythm and reduce associated health risks.",
    options: [
      { name: "Medications", desc: "Medications may help control heart rate, maintain a more regular rhythm or reduce the risk of blood clots and stroke. Treatment recommendations are based on your individual medical needs." },
      { name: "Electrical Cardioversion", desc: "Electrical cardioversion is a procedure that uses a controlled electrical shock to help restore a normal heart rhythm in eligible patients with atrial fibrillation or atrial flutter." },
      { name: "Catheter Ablation", desc: "Catheter ablation is a minimally invasive procedure that targets the heart tissue responsible for abnormal electrical signals. It may be considered for certain patients when managing recurring AFib.", links: [{ label: "Clinical Cardiac Electrophysiology", to: "/clinical-cardiac-electrophysiology" }] },
      { name: "Implantable Devices", desc: "Certain patients may benefit from implantable cardiac devices, depending on their heart rhythm condition and individual needs. Options may include pacemakers or other specialized devices.", links: [{ label: "Pacemaker Implantation", to: "/pacemaker-implantation" }, { label: "ICD Implantation", to: "/icd-implantation" }] },
    ],
    optionsOutro:
      "Not every treatment is appropriate for every patient. Your specialist will explain the potential benefits, risks and available options before recommending a treatment plan.",
    faqs: [
      { q: "What raises the risk of AFib?", a: "Several factors may increase the likelihood of developing atrial fibrillation, including high blood pressure, advancing age, heart disease, diabetes, obesity and sleep apnea. Your healthcare professional can help assess your individual risk factors." },
      { q: "Can I have AFib without symptoms?", a: "Yes. Some people experience atrial fibrillation without noticeable symptoms. It may be discovered during a routine examination or an ECG performed for another reason." },
      { q: "Do lifestyle habits matter?", a: "Yes. Managing blood pressure, maintaining a healthy lifestyle, limiting excessive alcohol consumption, staying physically active as medically appropriate and addressing sleep apnea may help support overall heart health. Discuss lifestyle changes with your healthcare professional." },
    ],
    living: [
      "Managing atrial fibrillation often involves continued medical care and regular follow-up. Your care plan may include medication management, heart rhythm monitoring, lifestyle recommendations and procedural treatment when appropriate.",
      "At Heart Rhythm Associates, we focus on helping patients understand their condition, review their treatment options and stay informed throughout their ongoing heart care.",
    ],
    disclaimer:
      "This page is for general informational purposes only and is not intended to replace professional medical advice, diagnosis or treatment. Please consult your healthcare professional about your individual heart health and treatment options.",
    ctaTitle: "Questions About Atrial Fibrillation and Flutter?",
    ctaText:
      "If you are experiencing irregular heartbeats or have been diagnosed with atrial fibrillation, getting an appropriate medical evaluation is an important step in understanding your heart health. Heart Rhythm Associates provides specialized heart rhythm care in Greenville, NC. Request an appointment to discuss your symptoms and available treatment options with our team.",
  },
  {
    slug: "clinical-cardiac-electrophysiology",
    title: "Clinical Cardiac Electrophysiology",
    icon: "ep",
    image: "/images/ep.webp",
    imageAlt: "Doctor in a white coat showing a patient an illustrated heart diagram on a tablet in a medical office",
    short: "Specialized diagnosis and treatment of conditions affecting the heart's electrical system.",
    tagline: "Specialized evaluation and treatment of heart rhythm disorders by experienced cardiac specialists in Greenville, NC.",
    seoTitle: "Cardiac Electrophysiologist in Greenville, NC | HRA",
    seoDescription:
      "Looking for an electrophysiologist in Greenville, NC? Heart Rhythm Associates provides specialized evaluation and care for heart rhythm disorders.",
    overview: [
      "Clinical cardiac electrophysiology is a specialized area of cardiology focused on understanding, diagnosing and treating problems involving the heart's electrical system. A cardiac electrophysiologist evaluates abnormal heart rhythms and helps patients explore appropriate treatment options.",
      "At Heart Rhythm Associates, we provide specialized care for patients experiencing heart rhythm concerns, including atrial fibrillation, atrial flutter, supraventricular tachycardia (SVT), heart block and bradycardia.",
      "If you are searching for a cardiac electrophysiologist in Greenville, NC, our team can help you understand your symptoms and available care options.",
    ],
    reasonsTitle: "When to See an Electrophysiologist",
    reasonsIntro: ["You may benefit from an evaluation by an electrophysiologist if you experience:"],
    reasons: [
      "Heart palpitations or a racing heartbeat",
      "Unexplained dizziness or lightheadedness",
      "Fainting or near-fainting episodes",
      "Unexplained shortness of breath",
      "Chest discomfort or unusual heart sensations",
      "A previous diagnosis of a heart rhythm disorder",
    ],
    reasonsOutro:
      "If you are looking for an electrophysiologist near me or an arrhythmia doctor near me, speak with a healthcare professional about your symptoms and whether a specialist evaluation is appropriate.",
    expectTitle: "How Rhythm Disorders Are Evaluated",
    expectIntro:
      "Your first visit begins with a conversation about your symptoms, medical history and daily routine. Your specialist may recommend diagnostic tests to understand your heart rhythm and explain the findings and available options.",
    expect: [
      { name: "Electrocardiogram (ECG/EKG)", desc: "An ECG records the electrical activity of your heart and helps identify certain abnormal heart rhythms." },
      { name: "Holter Monitoring", desc: "A Holter monitor is a wearable device that continuously records your heart rhythm, commonly over 24–48 hours." },
      { name: "Implantable Loop Recorder", desc: "An implantable loop recorder provides long-term heart rhythm monitoring and may help identify infrequent or unexplained rhythm abnormalities." },
      { name: "Electrophysiology (EP) Study", desc: "An EP study is a specialized catheter-based procedure that maps and evaluates the heart's electrical system to help identify the source of certain rhythm disorders." },
    ],
    optionsTitle: "Treatment Options Your Specialist May Discuss",
    optionsIntro:
      "Treatment recommendations depend on your heart rhythm condition, symptoms, medical history and individual health needs.",
    options: [
      { name: "Medications", desc: "Antiarrhythmic medications, rate-control drugs and other prescribed treatments may help manage abnormal heart rhythms and related risks." },
      { name: "Catheter Ablation", desc: "A minimally invasive procedure that targets the heart tissue responsible for certain abnormal electrical signals. Your specialist can determine whether cardiac ablation may be appropriate for your condition.", links: [{ label: "Atrial Fibrillation and Flutter", to: "/atrial-fibrillation-and-flutter" }, { label: "Supraventricular Tachycardia (SVT)", to: "/supraventricular-tachycardia-svt" }] },
      { name: "Pacemaker", desc: "An implanted device that helps maintain an appropriate heart rate when the heart beats too slowly or electrical signals are disrupted.", links: [{ label: "Pacemaker Implantation", to: "/pacemaker-implantation" }] },
      { name: "Implantable Cardioverter Defibrillator (ICD)", desc: "An implanted device that monitors heart rhythm and can deliver treatment for certain dangerous fast heart rhythms.", links: [{ label: "ICD Implantation", to: "/icd-implantation" }] },
      { name: "Cardioversion", desc: "A medical procedure that uses a controlled electrical shock or medication to help restore a normal heart rhythm in eligible patients.", links: [{ label: "Atrial Fibrillation and Flutter", to: "/atrial-fibrillation-and-flutter" }] },
    ],
    optionsOutro:
      "Not every treatment is appropriate for every patient. Your specialist will discuss the available options based on your health and individual needs.",
    faqs: [
      { q: "Do I need a referral?", a: "Referral requirements may depend on your insurance plan and individual circumstances. Contact our office to confirm whether a referral is needed before scheduling your appointment." },
      { q: "What should I bring to my visit?", a: "Please bring your photo ID, insurance information, current medication list, relevant medical records and any previous ECG, Holter monitor or heart-related test results." },
      { q: "What is an EP study?", a: "An electrophysiology study is a specialized procedure that evaluates the electrical activity of your heart. It helps identify the source of certain abnormal heart rhythms and can guide treatment decisions." },
    ],
    living: [
      "Our team works with each patient to develop a personalized care plan that may combine medication management, procedural treatment and ongoing monitoring.",
      "We focus on helping patients understand their heart rhythm condition, available treatment options and the next steps in their care.",
    ],
    disclaimer:
      "This page is for general informational purposes only and is not intended to replace professional medical advice, diagnosis or treatment. Please consult your healthcare professional about your individual heart health and treatment options.",
    ctaTitle: "Questions About Clinical Cardiac Electrophysiology?",
    ctaText:
      "Looking for a cardiac electrophysiologist or arrhythmia specialist in Greenville, NC? Heart Rhythm Associates is here to help you explore specialized heart rhythm care. Request an appointment and our team will follow up with you.",
  },
  {
    slug: "implantable-cardiac-monitor",
    title: "Implantable Cardiac Monitor",
    icon: "icm",
    image: "/images/icm.webp",
    imageAlt: "Clinician in a white coat holding a clipboard beside a patient exercising on a machine while a monitor displays heart rhythm and breathing readings",
    short: "Long-term monitoring to help detect and record irregular heart rhythm events.",
    tagline: "Long-term heart rhythm monitoring to help identify unexplained symptoms and detect irregular heartbeats that may not appear during routine testing.",
    seoDescription:
      "Implantable cardiac monitor (loop recorder) evaluation at Heart Rhythm Associates in Greenville, NC, for unexplained fainting, palpitations and suspected arrhythmias.",
    overview: [
      "An implantable cardiac monitor (ICM), also known as an implantable loop recorder, is a small device placed just beneath the skin of the chest to continuously record the heart's electrical activity over an extended period. If you are looking for an implantable cardiac monitor in Greenville, NC, our electrophysiology team can help you understand whether long-term monitoring is right for you.",
      "Unlike traditional heart monitoring devices that record activity for a limited time, an implantable cardiac monitor can capture occasional or infrequent heart rhythm abnormalities that may otherwise be difficult to detect.",
      "The recorded information can help your healthcare team evaluate symptoms such as unexplained fainting, dizziness, palpitations and suspected irregular heartbeats.",
      "At Heart Rhythm Associates, we provide specialized evaluation and monitoring for patients who may benefit from long-term heart rhythm assessment. If you are considering loop recorder implantation in Greenville, NC, our team can help explain the procedure, its purpose and what to expect during follow-up care.",
    ],
    reasonsTitle: "Reasons Your Specialist May Suggest an ICM",
    reasonsIntro: [
      "Your specialist may recommend an implantable cardiac monitor when symptoms occur occasionally or when shorter monitoring tests have not provided enough information about your heart rhythm.",
      "Common reasons include:",
    ],
    reasons: [
      "Unexplained fainting or loss of consciousness (syncope)",
      "Recurrent dizziness or lightheadedness",
      "Unexplained heart palpitations",
      "Evaluation following a stroke without an identified cause",
      "Suspected but undetected atrial fibrillation",
      "Continued heart rhythm monitoring after certain cardiac events",
    ],
    reasonsOutro:
      "Your specialist will review your symptoms, medical history and previous test results to determine whether long-term monitoring may be appropriate.",
    expectTitle: "What to Expect",
    expectIntro:
      "Loop recorder implantation is generally performed as a brief outpatient procedure. Your healthcare team will explain the preparation, procedure and aftercare instructions based on your individual needs.",
    expect: [
      { name: "Preparation", desc: "Your care team will review your medical history, medications and any necessary pre-procedure instructions. The area where the monitor will be placed is prepared for the procedure." },
      { name: "Device Placement", desc: "The specialist uses local anesthesia and makes a small incision in the chest area. The implantable cardiac monitor is placed just beneath the skin." },
      { name: "Closing the Incision", desc: "Once the device is positioned, the small incision is closed. Your care team will provide instructions on caring for the area and what to expect during recovery." },
      { name: "Device Activation and Monitoring", desc: "The monitor is activated to record heart rhythm activity. Depending on the device and monitoring plan, recorded information can be transmitted to your healthcare team for review." },
    ],
    expectOutro:
      "Your specialist will explain how to use any accompanying equipment and when to report symptoms or concerns.",
    optionsTitle: "What the Monitor Offers",
    optionsIntro:
      "An implantable cardiac monitor provides several features that may help your healthcare team evaluate heart rhythm concerns over time.",
    options: [
      { name: "Long-Term Monitoring", desc: "Records heart rhythm activity over an extended period, potentially capturing infrequent abnormalities that shorter monitoring tests may miss.", links: [{ label: "Clinical Cardiac Electrophysiology", to: "/clinical-cardiac-electrophysiology" }] },
      { name: "Wireless Data Transmission", desc: "Compatible devices can transmit recorded information to your healthcare team remotely, allowing review without requiring every reading to be collected during an office visit." },
      { name: "Discreet Design", desc: "The small device is placed beneath the skin and is designed for ongoing monitoring without the need to wear an external recording device every day." },
    ],
    optionsOutro:
      "Not every monitoring option is appropriate for every patient. Your specialist will explain the expected benefits, limitations and monitoring plan based on your health and individual needs.",
    faqs: [
      { q: "Will the monitor affect my daily activities?", a: "Most patients can return to many normal daily activities after their specialist confirms that the incision has healed appropriately. Your care team will explain any temporary activity restrictions and precautions following implantation." },
      { q: "Is it MRI compatible?", a: "MRI compatibility depends on the specific monitor model and its manufacturer instructions. Always inform your healthcare provider and MRI team that you have an implanted cardiac monitor before undergoing an MRI scan." },
      { q: "How long does the battery last?", a: "Battery life varies depending on the device model, monitoring requirements and manufacturer specifications. Your specialist can explain the expected battery life of the device selected for you." },
      { q: "How is the monitor removed?", a: "The implantable monitor can be removed through a minor procedure when monitoring is no longer needed or when the device reaches the end of its service life. Your specialist will explain the removal process and timing." },
    ],
    living: [
      "An implantable cardiac monitor works quietly beneath the skin while recording your heart rhythm over time. The information collected can help your healthcare team evaluate symptoms and identify rhythm changes that may require further attention.",
      "Your follow-up plan may include remote monitoring, scheduled appointments and review of recorded heart rhythm events.",
      "At Heart Rhythm Associates, we focus on helping patients understand their monitoring results and the next steps in their ongoing heart care.",
    ],
    related: [{ label: "Clinical Cardiac Electrophysiology", to: "/clinical-cardiac-electrophysiology" }],
    disclaimer:
      "This page is for general informational purposes only and is not intended to replace professional medical advice, diagnosis or treatment. Please consult your healthcare professional about your individual condition and monitoring options.",
    ctaTitle: "Questions About Implantable Cardiac Monitoring?",
    ctaText:
      "If you have experienced unexplained fainting, dizziness, palpitations or other symptoms that may require long-term heart rhythm monitoring, a specialist evaluation can help determine the appropriate next steps. Heart Rhythm Associates provides specialized heart rhythm evaluation and monitoring in Greenville, NC. Contact our team to discuss whether an implantable cardiac monitor or loop recorder implantation may be appropriate for your individual needs.",
  },
  {
    slug: "icd-implantation",
    title: "ICD Implantation",
    icon: "icd",
    image: "/images/icd.webp",
    imageAlt: "Cardiologist speaking with a patient about a heart device",
    short: "An implantable cardioverter-defibrillator (ICD) may be used to monitor the heart and help treat certain dangerous fast heart rhythms.",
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
    imageAlt: "Clinician in blue scrubs and a face mask showing an older patient a heart illustration on a tablet in an exam room",
    short: "A small electronic device that helps regulate the heartbeat when the heart beats too slowly or irregularly.",
    tagline: "Specialized evaluation and pacemaker care to help manage slow or irregular heart rhythms in Greenville, NC.",
    seoTitle: "Pacemaker Specialist in Greenville, NC | HRA",
    seoDescription:
      "Looking for pacemaker implantation in Greenville, NC? Heart Rhythm Associates provides specialized evaluation and personalized care for slow and irregular heart rhythms.",
    overview: [
      "A pacemaker is a small electronic device implanted beneath the skin of the chest to help regulate the heartbeat. It sends electrical signals to the heart when needed, helping maintain an appropriate heart rate. If you are looking for a pacemaker specialist in Greenville, NC, our team can help you understand your heart rhythm condition and explore appropriate treatment options.",
      "Pacemakers may be recommended for people whose hearts beat too slowly or whose electrical signals are delayed or interrupted. These conditions can cause symptoms such as dizziness, fatigue, weakness or fainting.",
      "At Heart Rhythm Associates, we provide specialized evaluation for patients who may benefit from pacemaker therapy. Our [clinical cardiac electrophysiology](/clinical-cardiac-electrophysiology) services focus on evaluating and managing conditions involving the heart's electrical system.",
      "If you are considering pacemaker implantation in Greenville, NC, our team can help you understand what to expect before, during and after the procedure.",
    ],
    reasonsTitle: "Reasons Your Specialist May Consider a Pacemaker",
    reasonsIntro: [
      "A pacemaker may be recommended when the heart's natural electrical system cannot consistently maintain an appropriate heart rate.",
      "Your specialist may consider pacemaker therapy for conditions such as:",
    ],
    reasons: [
      "Bradycardia (slow heart rate)",
      "Heart block (a delay or interruption in electrical signals)",
      "Sick sinus syndrome",
      "Fainting associated with slow heart rhythms",
      "Certain heart failure conditions that may benefit from cardiac resynchronization therapy (CRT)",
      "Heart rhythm problems following certain cardiac procedures",
    ],
    reasonsOutro:
      "Your specialist will review your symptoms, medical history and diagnostic test results before determining whether pacemaker implantation is appropriate.",
    expectTitle: "What to Expect During Implantation",
    expectIntro:
      "Pacemaker implantation is generally performed in a controlled medical setting using local anesthesia and, when appropriate, mild sedation. Your care team will explain the procedure and preparation based on your individual needs.",
    expect: [
      { name: "Preparation", desc: "The chest area is cleaned and numbed. Your care team will help keep you comfortable and explain what to expect during the procedure." },
      { name: "Lead Placement", desc: "One or more leads are guided through a vein beneath the collarbone and positioned inside the heart using imaging guidance." },
      { name: "Pacemaker Placement", desc: "The pacemaker is placed in a small pocket beneath the skin, usually below the collarbone, and connected to the leads." },
      { name: "Programming and Testing", desc: "The device is programmed and tested to confirm that it is functioning as intended. The incision is then closed." },
      { name: "Recovery and Follow-Up", desc: "Many patients can return home the same day or after an overnight stay, depending on their condition and medical team's recommendation. Your specialist will provide recovery instructions and follow-up guidance." },
    ],
    optionsTitle: "What a Pacemaker Can Do",
    optionsIntro:
      "A pacemaker is designed to support heart rhythm when the heart's natural electrical system needs assistance.",
    options: [
      { name: "Supports the Heart Rhythm", desc: "Helps address symptoms associated with certain slow heart rhythms, including fatigue, dizziness and fainting." },
      { name: "Works Around the Clock", desc: "Monitors heart rhythm continuously and provides pacing support when needed, during the day and night." },
      { name: "Remote Monitoring", desc: "Compatible pacemaker systems may send device information to your healthcare team remotely, helping support follow-up between office visits. Learn more about [implantable cardiac monitoring](/implantable-cardiac-monitor)." },
    ],
    optionsOutro:
      "Your specialist will explain the expected benefits, device features and limitations based on your individual condition and the pacemaker selected.",
    faqs: [
      { q: "Will a pacemaker affect my daily activities?", a: "Most patients can gradually return to many regular activities after recovery. Your specialist may recommend temporary restrictions, particularly on lifting or moving the arm on the side of the implant. Follow your care team's instructions before resuming exercise or strenuous activities." },
      { q: "Can I use a cell phone or microwave?", a: "Most everyday household appliances, including properly functioning microwave ovens, can generally be used with a modern pacemaker. Cell phones should be kept at least six inches away from the implanted device and should not be stored in a pocket directly over it. Follow the specific guidance provided by your device manufacturer and healthcare team." },
      { q: "Is a pacemaker MRI compatible?", a: "Some modern pacemakers are designed to be MRI-conditional, while others may not be suitable for MRI under certain conditions. Always inform your healthcare provider and MRI team about your implanted device before undergoing an MRI scan." },
      { q: "What happens when the battery runs low?", a: "Your pacemaker battery is checked during routine device follow-up and monitoring. When the battery approaches the end of its service life, your specialist will discuss replacement of the pulse generator. The timing depends on the device and individual usage." },
    ],
    living: [
      "A pacemaker continuously monitors and supports your heart rhythm without requiring daily operation or charging. Regular follow-up allows your healthcare team to check battery status, review stored rhythm information and assess device performance.",
      "Your care plan may include scheduled device checks, remote monitoring and adjustments when needed.",
      "At Heart Rhythm Associates, we focus on helping patients understand their device, follow their care plan and stay informed about their ongoing heart health.",
    ],
    disclaimer:
      "This page is for general informational purposes only and is not intended to replace professional medical advice, diagnosis or treatment. Please consult your healthcare professional about your individual condition and treatment options.",
    ctaTitle: "Questions About Pacemaker Implantation?",
    ctaText:
      "If you have been diagnosed with a slow heart rhythm, heart block or another condition that may require pacing support, a specialist evaluation can help you understand your treatment options. Heart Rhythm Associates provides specialized heart rhythm evaluation and pacemaker care in Greenville, NC. Contact our team to discuss your concerns and request an appointment.",
  },
  {
    slug: "palpitation-management",
    title: "Palpitation Management",
    icon: "palpitation",
    image: "/images/palpitation.webp",
    imageAlt: "Doctor in a white coat and blue tie with a stethoscope holding a small red heart-shaped model against the coat",
    short: "Evaluation and care to help identify and address the causes of pounding, fluttering or skipped heartbeats.",
    tagline: "Evaluation for irregular, racing or skipping heartbeats.",
    seoTitle: "Heart Palpitations Treatment in Greenville, NC | HRA",
    seoDescription:
      "Experiencing heart palpitations or an irregular heartbeat? Heart Rhythm Associates in Greenville, NC, provides specialized evaluation and personalized care.",
    overview: [
      "Heart palpitations are sensations that your heart is pounding, fluttering, racing or skipping beats. You may notice them in your chest, throat or neck. They can last a few seconds or several minutes and may occur occasionally or repeatedly.",
      "Palpitations can be triggered by everyday factors such as stress, caffeine, alcohol or certain medications. However, recurring episodes may sometimes be associated with an underlying heart rhythm condition that requires medical evaluation.",
      "Common causes include [atrial fibrillation and atrial flutter](/atrial-fibrillation-and-flutter), [supraventricular tachycardia (SVT)](/supraventricular-tachycardia-svt), premature ventricular contractions (PVCs), thyroid disorders and anemia.",
      "At Heart Rhythm Associates, we provide specialized evaluation to help identify possible causes of heart palpitations and determine appropriate care options, including heart palpitations treatment when it is needed, for patients in Greenville, NC. Our [clinical cardiac electrophysiology](/clinical-cardiac-electrophysiology) services focus on evaluating and managing conditions involving the heart's electrical system.",
    ],
    reasonsTitle: "Seek an Evaluation if Palpitations Come With",
    reasonsIntro: [
      "Although occasional palpitations may not indicate a serious condition, certain accompanying symptoms should be evaluated by a healthcare professional.",
    ],
    reasons: [
      "Chest discomfort or pressure",
      "Shortness of breath",
      "Dizziness or lightheadedness",
      "Fainting or near-fainting episodes",
      "Unusual fatigue or weakness",
      "A rapid or irregular heartbeat that keeps recurring",
    ],
    reasonsOutro:
      "If you experience chest pain, fainting or severe difficulty breathing, seek urgent medical attention.",
    expectTitle: "What to Expect at Your Evaluation",
    expectIntro:
      "Your first visit begins with a conversation about your symptoms, medical history, medications and daily routine. Your specialist may recommend diagnostic tests to understand your heart rhythm and identify possible causes of your palpitations.",
    expect: [
      { name: "Electrocardiogram (ECG/EKG)", desc: "An ECG records the electrical activity of your heart and can help identify certain abnormal heart rhythms." },
      { name: "Holter Monitoring", desc: "A Holter monitor is a wearable device that continuously records your heart rhythm, commonly over 24–48 hours, to identify rhythm changes during everyday activities." },
      { name: "Event Monitoring", desc: "An event monitor records heart rhythm over an extended period and may help capture occasional irregular heartbeats that do not occur during a standard ECG." },
      { name: "Echocardiogram", desc: "An echocardiogram uses ultrasound to create images of your heart and evaluate its structure and pumping function." },
    ],
    expectOutro:
      "For symptoms that occur infrequently, your specialist may also discuss [implantable cardiac monitoring](/implantable-cardiac-monitor) to record heart rhythm over a longer period. Your specialist will recommend testing based on your symptoms and individual medical history.",
    optionsTitle: "Treatment Options Your Specialist May Discuss",
    optionsIntro:
      "Heart palpitations treatment and irregular heartbeat treatment depend on the underlying cause, frequency of symptoms and individual health needs. Not everyone experiencing palpitations requires treatment.",
    options: [
      { name: "Lifestyle Adjustments", desc: "Depending on the cause, your healthcare professional may recommend identifying and managing triggers such as excessive caffeine, alcohol, stress or inadequate sleep." },
      { name: "Medication Management", desc: "Medications may be considered to manage certain heart rhythm conditions, control heart rate or address an underlying medical cause." },
      { name: "Heart Rhythm Monitoring", desc: "Additional monitoring may be recommended when symptoms occur intermittently or when your specialist needs more information about your heart's electrical activity." },
      { name: "Specialized Procedures", desc: "For certain diagnosed rhythm disorders, your specialist may discuss procedures such as catheter ablation or other appropriate treatment options. Learn more about [clinical cardiac electrophysiology](/clinical-cardiac-electrophysiology) and specialized heart rhythm care." },
    ],
    optionsOutro:
      "The recommended approach depends on your diagnosis, medical history and individual needs. Your specialist will explain the potential benefits and risks of available options.",
    faqs: [],
    living: [
      "Managing recurring heart palpitations may involve follow-up appointments, symptom monitoring and treatment adjustments based on your evaluation results.",
      "Simple habits such as staying hydrated, managing stress, getting adequate sleep and limiting personal triggers may support overall heart health.",
      "At Heart Rhythm Associates, our team works with each patient to understand their symptoms, review relevant findings and develop an individualized care plan.",
    ],
    disclaimer:
      "This page is for general informational purposes only and is not intended to replace professional medical advice, diagnosis or treatment. Please consult your healthcare professional about your individual symptoms and treatment options.",
    ctaTitle: "Questions About Heart Palpitations?",
    ctaText:
      "Recurring heart palpitations or an irregular heartbeat can be concerning. Understanding the possible cause is an important step toward appropriate care. Heart Rhythm Associates provides specialized heart rhythm evaluation in Greenville, NC. Contact our team to discuss your concerns and request an appointment.",
  },
  {
    slug: "supraventricular-tachycardia-svt",
    title: "Supraventricular Tachycardia (SVT)",
    icon: "svt",
    image: "/images/svt.webp",
    imageAlt: "Clinician typing on a laptop beside a printed ECG heart rhythm strip, a stethoscope and a notebook",
    short: "Evaluation and treatment options for rapid heart rhythms that begin above the heart's ventricles.",
    tagline: "Specialized evaluation and treatment options for episodes of rapid heart rhythm that begin in the upper chambers of the heart.",
    seoTitle: "SVT Treatment in Greenville, NC | Heart Rhythm Associates",
    seoDescription:
      "Looking for SVT treatment in Greenville, NC? Heart Rhythm Associates provides specialized evaluation and treatment options for supraventricular tachycardia.",
    overview: [
      "Supraventricular tachycardia (SVT) is a heart rhythm condition that causes the heart to beat faster than normal. It occurs when abnormal electrical signals develop in the upper chambers of the heart or the electrical pathways connecting the upper and lower chambers. If you are looking for SVT treatment in Greenville, NC, our team can help you understand your condition and your options.",
      "Episodes may begin suddenly and stop just as quickly. Some people experience occasional episodes, while others may have recurring symptoms that interfere with their daily activities.",
      "At Heart Rhythm Associates, we provide specialized evaluation and care for patients experiencing SVT. Our team can help identify possible causes and discuss appropriate supraventricular tachycardia treatment options based on your individual condition.",
    ],
    reasonsTitle: "Common Symptoms",
    reasonsIntro: [
      "SVT symptoms can vary from person to person. Episodes may last for a few seconds or continue for several minutes or longer.",
      "Common symptoms include:",
    ],
    reasons: [
      "A sudden rapid or pounding heartbeat",
      "Palpitations or fluttering sensations in the chest",
      "Shortness of breath",
      "Dizziness or lightheadedness",
      "Fatigue or unusual weakness",
      "Chest discomfort or fainting",
    ],
    reasonsOutro:
      "If you experience chest pain, fainting or severe difficulty breathing, seek urgent medical attention.",
    expectTitle: "How SVT Is Evaluated",
    expectIntro:
      "Your first visit begins with a conversation about your symptoms, medical history and daily routine. Your specialist may recommend diagnostic tests to understand your heart rhythm and identify the type of SVT.",
    expect: [
      { name: "Electrocardiogram (ECG/EKG)", desc: "An ECG records the heart's electrical activity and may help identify characteristic patterns associated with SVT." },
      { name: "Holter or Event Monitoring", desc: "A Holter or event monitor records your heart rhythm over an extended period. These devices can help capture episodes that may not occur during a regular office visit." },
      { name: "Electrophysiology (EP) Study", desc: "An electrophysiology study evaluates the heart's electrical pathways using specialized catheters. It can help identify the source of an abnormal rhythm and determine whether a procedure may be appropriate." },
    ],
    expectOutro: "Learn more about our [clinical cardiac electrophysiology](/clinical-cardiac-electrophysiology) services.",
    optionsTitle: "Treatment Options Your Specialist May Discuss",
    optionsIntro:
      "Supraventricular tachycardia treatment depends on the type of SVT, how often episodes occur, symptom severity and your overall health.",
    options: [
      { name: "Vagal Maneuvers", desc: "Certain techniques, when recommended by your healthcare professional, may help slow the heart rate during some types of SVT episodes." },
      { name: "Medication Therapy", desc: "Medications such as beta-blockers, calcium channel blockers or other prescribed antiarrhythmic drugs may help control heart rate or reduce recurring episodes." },
      { name: "Cardioversion", desc: "A controlled electrical procedure that may be used to restore a normal heart rhythm in certain situations when clinically appropriate." },
      { name: "Catheter Ablation", desc: "A minimally invasive procedure that targets the abnormal electrical pathway responsible for certain types of SVT. It may be considered for patients with recurring episodes or when other treatments are not suitable." },
    ],
    optionsOutro:
      "Your specialist will explain the potential benefits, risks and limitations of each option before recommending an individualized treatment plan.",
    faqs: [
      { q: "Is SVT dangerous?", a: "Many types of SVT are manageable, but the significance of the condition depends on the specific rhythm, symptoms and underlying health. A medical evaluation can help determine the appropriate approach." },
      { q: "What should I do during an SVT episode?", a: "Stop strenuous activity and follow the instructions provided by your healthcare professional. Do not attempt unfamiliar techniques or take additional medication without medical guidance. Seek urgent care if you experience chest pain, fainting or severe shortness of breath." },
      { q: "Will I need medication forever?", a: "Not necessarily. Some patients manage SVT with medication, while others may be candidates for catheter ablation or other approaches. Treatment duration depends on the type of SVT and individual response to care." },
    ],
    living: [
      "Managing SVT may involve regular follow-up, symptom monitoring and adjustments to your treatment plan. Your specialist will consider the frequency of episodes, diagnostic findings and overall health when recommending ongoing care.",
      "At Heart Rhythm Associates, we work with each patient to understand their condition, discuss available treatment options and develop a personalized approach to heart rhythm management.",
    ],
    related: [
      { label: "Palpitation Management", to: "/palpitation-management" },
      { label: "Atrial Fibrillation and Flutter", to: "/atrial-fibrillation-and-flutter" },
      { label: "Clinical Cardiac Electrophysiology", to: "/clinical-cardiac-electrophysiology" },
    ],
    disclaimer:
      "This page is for general informational purposes only and is not intended to replace professional medical advice, diagnosis or treatment. Please consult your healthcare professional about your individual condition and treatment options.",
    ctaTitle: "Questions About Supraventricular Tachycardia (SVT)?",
    ctaText:
      "Recurring episodes of a rapid heartbeat can be concerning. Understanding the cause of your symptoms is an important step toward appropriate care. Heart Rhythm Associates provides specialized heart rhythm evaluation and treatment options in Greenville, NC. Contact our team to discuss your concerns and request an appointment.",
  },
  {
    slug: "watchman-device",
    title: "Watchman Device",
    icon: "watchman",
    image: "/images/watchman.webp",
    imageAlt: "Hand holding a blood pressure gauge beside a digital blood pressure monitor and a printed ECG heart rhythm strip",
    short: "A one-time implant procedure that closes off the left atrial appendage to help reduce stroke risk in eligible patients with atrial fibrillation.",
    tagline: "A minimally invasive stroke-risk reduction option for eligible people with non-valvular atrial fibrillation.",
    seoTitle: "Watchman Device in Greenville, NC | HRA",
    seoDescription:
      "Learn about the Watchman device and procedure in Greenville, NC. Heart Rhythm Associates provides specialized evaluation for eligible patients with atrial fibrillation.",
    overview: [
      "The Watchman device is a small implant designed to help reduce the risk of stroke in certain people with non-valvular [atrial fibrillation (AFib)](/atrial-fibrillation-and-flutter). In patients with AFib, blood clots can form in a small pouch of the heart called the left atrial appendage (LAA). These clots may travel through the bloodstream and cause a stroke. If you are looking for a Watchman device in Greenville, NC, Heart Rhythm Associates can evaluate whether it may be right for you.",
      "The Watchman device is placed in the left atrial appendage to help seal it off and reduce the chance of blood clots escaping into the bloodstream.",
      "For some patients who need an alternative to long-term blood-thinning medication, this procedure may be an appropriate option following a specialist evaluation.",
      "At Heart Rhythm Associates, our [clinical cardiac electrophysiology](/clinical-cardiac-electrophysiology) team helps patients understand their treatment options and determine whether Watchman device implantation may be suitable for their individual condition. If you are considering the Watchman procedure in Greenville, NC, our team can discuss the evaluation process and available options.",
    ],
    reasonsTitle: "Who Your Specialist May Consider for Evaluation",
    reasonsIntro: [
      "Your specialist may evaluate you for a Watchman procedure based on your heart rhythm condition, stroke risk, bleeding history and overall health.",
      "You may be considered for an evaluation if you:",
    ],
    reasons: [
      "Have non-valvular atrial fibrillation",
      "Have been recommended blood-thinning medication to reduce stroke risk",
      "Have experienced bleeding complications associated with blood thinners",
      "Have concerns about the long-term use of anticoagulant medication",
      "Have medical conditions that increase your risk of bleeding",
      "Prefer to discuss an alternative to long-term blood-thinning medication, if clinically appropriate",
    ],
    reasonsOutro:
      "Eligibility depends on individual medical factors. Your specialist will review your medical history and explain whether this procedure may be appropriate for you.",
    expectTitle: "What to Expect During the Procedure",
    expectIntro:
      "The Watchman procedure in Greenville, NC is a catheter-based treatment that does not require open-heart surgery. Your care team will explain the procedure, preparation and recovery process before treatment.",
    expect: [
      { name: "Preparation", desc: "The procedure is typically performed in a hospital cardiac catheterization lab under general anesthesia. Your medical team will review your health history and provide instructions before the procedure." },
      { name: "Catheter Insertion", desc: "A thin, flexible catheter is inserted through a vein in the upper leg and guided toward the heart using real-time imaging." },
      { name: "Accessing the Left Atrial Appendage", desc: "The specialist guides the catheter into the left atrial appendage through a small opening between the heart's upper chambers." },
      { name: "Watchman Device Placement", desc: "The Watchman device is positioned at the opening of the left atrial appendage to help seal it and prevent blood clots from escaping." },
      { name: "Recovery and Follow-Up", desc: "After the procedure, your care team will monitor your recovery and provide instructions. Follow-up imaging is used to check device placement and closure. Your specialist will explain your medication plan and follow-up schedule." },
    ],
    optionsTitle: "Points Your Specialist May Review With You",
    optionsIntro:
      "Before recommending a Watchman procedure, your specialist will discuss the potential benefits, limitations and follow-up requirements.",
    options: [
      { name: "Stroke Risk Reduction", desc: "The Watchman device is designed to reduce stroke risk in appropriately selected patients with non-valvular atrial fibrillation by closing off the left atrial appendage." },
      { name: "One-Time Procedure", desc: "The device is implanted through a catheter-based procedure. Follow-up appointments and imaging are still necessary to evaluate the result." },
      { name: "Temporary Blood Thinner", desc: "Blood-thinning medication is generally prescribed for a period after implantation. Your specialist will determine the appropriate medication and duration based on your individual needs and follow-up findings." },
    ],
    optionsOutro:
      "Not every option is right for every person. Your specialist will recommend what fits your health, medical history and preferences.",
    faqs: [
      { q: "How does it compare to blood thinners?", a: "Blood-thinning medications help reduce the formation of blood clots throughout the bloodstream. The Watchman device works differently by sealing off the left atrial appendage, where many AFib-related blood clots originate. Your specialist can explain the potential benefits and limitations of each approach." },
      { q: "Will I need blood thinners afterward?", a: "Many patients need blood-thinning medication for a period after the procedure while the heart tissue heals around the device. The medication plan may change after follow-up imaging, depending on your individual results and your specialist's recommendations." },
      { q: "Is the device MRI compatible?", a: "MRI compatibility depends on the specific Watchman device model and its manufacturer guidelines. Inform your healthcare provider and MRI team about your implanted device before undergoing an MRI scan." },
      { q: "What is recovery like?", a: "Recovery varies between patients. Your care team will provide instructions about activity, incision care, medications and follow-up appointments. Follow their guidance and contact them if you experience any concerning symptoms." },
    ],
    living: [
      "Once the device is implanted, follow-up imaging helps your specialist confirm its position and assess how well the left atrial appendage is sealed.",
      "The device does not require charging or routine mechanical maintenance. However, regular follow-up remains important to monitor your heart health and review your treatment plan.",
      "At Heart Rhythm Associates, we work with patients throughout the follow-up process and help them understand their ongoing care recommendations.",
    ],
    disclaimer:
      "This page is for general informational purposes only and is not intended to replace professional medical advice, diagnosis or treatment. Watchman device eligibility and treatment recommendations depend on individual medical circumstances. Please consult your healthcare professional about your condition and available options.",
    ctaTitle: "Questions About the Watchman Device?",
    ctaText:
      "If you have atrial fibrillation and are exploring options to reduce your stroke risk, a specialist evaluation can help you understand whether the Watchman procedure may be appropriate for you. Heart Rhythm Associates provides specialized heart rhythm evaluation in Greenville, NC. Contact our team to discuss your concerns and request an appointment.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
