const SUBJECTS = [
 {name:"Dental Anatomy",year:1,summary:"Tooth morphology describes the shape and surface features of teeth. The crown is covered by enamel and the root by cementum.",focus:"Compare incisors, canines, premolars and molars."},
 {name:"General Anatomy",year:1,summary:"Anatomy studies body structure. The head and neck contain closely related bones, muscles, nerves and vessels.",focus:"Review the skull and the branches of the trigeminal nerve."},
 {name:"Physiology",year:1,summary:"Physiology explains how living systems function. Homeostasis maintains internal conditions within a suitable range.",focus:"Review membrane transport and nerve impulses."},
 {name:"Biochemistry",year:1,summary:"Enzymes catalyse biochemical reactions. Proteins, lipids and carbohydrates have distinct structural and metabolic roles.",focus:"Review enzyme activity and carbohydrate metabolism."},
 {name:"Dental Materials",year:2,summary:"Dental materials are selected for properties such as strength, setting behaviour and biocompatibility.",focus:"Compare the broad properties of gypsum and impression materials."},
 {name:"General Pathology",year:2,summary:"Inflammation is a response to injury or infection. Acute and chronic inflammation differ in their typical cellular patterns.",focus:"Review the signs and phases of inflammation."},
 {name:"Microbiology",year:2,summary:"Microbiology studies microorganisms. Bacterial structure and growth conditions help distinguish major groups.",focus:"Review bacterial cell walls and oral biofilms."},
 {name:"Pharmacology",year:2,summary:"Pharmacokinetics describes what the body does to a drug, including absorption, distribution, metabolism and excretion.",focus:"Review pharmacokinetic terms and receptor concepts."},
 {name:"Oral Pathology",year:3,summary:"Oral pathology studies diseases affecting oral and maxillofacial tissues. A lesion is described by its site, appearance and history.",focus:"Review common descriptive terms for oral lesions."},
 {name:"Public Health Dentistry",year:4,summary:"Dental public health focuses on oral health at population level. Prevalence describes the proportion affected at a specified time.",focus:"Review prevention levels and oral health surveys."},
 {name:"Oral Medicine",year:4,summary:"Oral medicine connects oral health with systemic health. A structured history helps frame a clinical assessment.",focus:"Review oral symptoms and the purpose of a medical history."},
 {name:"Prosthodontics",year:4,summary:"Prosthodontics concerns the replacement of missing teeth and associated structures. Retention resists removal along the path of insertion.",focus:"Distinguish support, retention and stability."},
 {name:"Periodontics",year:3,summary:"The periodontium includes gingiva, periodontal ligament, cementum and alveolar bone.",focus:"Review the tissues supporting a tooth."},
 {name:"Orthodontics",year:3,summary:"Orthodontics studies tooth position and jaw relationships. Occlusion describes contact relationships between teeth.",focus:"Review the basic features of molar relationships."},
 {name:"General Medicine",year:3,summary:"General medicine provides context for systemic conditions relevant to dental care.",focus:"Review the major organ systems and medical terminology."},
 {name:"General Surgery",year:3,summary:"General surgery covers principles of surgical disease and perioperative care.",focus:"Review basic terminology and the stages of healing."},
 {name:"Oral & Maxillofacial Surgery",year:3,summary:"This specialty concerns the mouth, jaws and related facial structures.",focus:"Review the anatomical boundaries of the oral and maxillofacial region."},
 {name:"Conservative Dentistry & Endodontics",year:3,summary:"Conservative dentistry focuses on preserving tooth structure. Endodontics concerns the dental pulp and root canal system.",focus:"Review the structure of the pulp chamber."},
 {name:"Paediatric Dentistry",year:4,summary:"Paediatric dentistry concerns oral health in children and adolescents.",focus:"Compare primary and permanent dentitions."}
];

// Expanded Indian BDS syllabus map. Colleges can arrange papers differently.
const SYLLABUS = [
 {year:1,subjects:["General Human Anatomy, Embryology & Histology","General Human Physiology","Biochemistry, Nutrition & Dietetics","Dental Anatomy, Embryology & Oral Histology","Dental Materials","Preclinical Prosthodontics","Preclinical Conservative Dentistry"]},
 {year:2,subjects:["General Pathology","Microbiology","General & Dental Pharmacology","Dental Materials","Preclinical Conservative Dentistry","Preclinical Prosthodontics & Crown and Bridge","Oral Pathology & Oral Microbiology"]},
 {year:3,subjects:["General Medicine","General Surgery","Oral Pathology & Oral Microbiology","Conservative Dentistry & Endodontics","Oral & Maxillofacial Surgery","Orthodontics & Dentofacial Orthopaedics","Paediatric & Preventive Dentistry","Periodontology","Prosthodontics & Crown and Bridge"]},
 {year:4,subjects:["Prosthodontics, Crown & Bridge and Implantology","Conservative Dentistry & Endodontics","Oral Medicine & Radiology","Oral & Maxillofacial Surgery","Orthodontics & Dentofacial Orthopaedics","Paediatric & Preventive Dentistry","Periodontology","Public Health Dentistry"]},
 {year:5,subjects:["Compulsory Rotatory Dental Internship","Oral Medicine & Radiology Posting","Oral Surgery Posting","Periodontology Posting","Prosthodontics Posting","Conservative Dentistry Posting","Paediatric Dentistry Posting","Public Health Dentistry and Community Posting"]}
];
const QUESTIONS = [
 [0,"Which tissue covers the anatomical crown?","Cementum","Enamel","Pulp","Dentin","Enamel covers the anatomical crown and is the hardest tissue in the body." ,1],
 [0,"Which tooth type typically has a single prominent cusp?","Canine","Incisor","Molar","Premolar","Canines usually have one prominent cusp.",0],
 [0,"What is the usual number of permanent teeth including third molars?","20","28","32","24","The complete permanent dentition usually has 32 teeth.",2],
 [0,"Which tissue covers the anatomical root?","Enamel","Cementum","Pulp","Gingiva","Cementum covers the root surface.",1],
 [1,"Which cranial nerve provides the main sensory supply to the face?","Facial","Vagus","Trigeminal","Hypoglossal","The trigeminal nerve is the principal sensory nerve of the face.",2],
 [1,"Which bone forms the lower jaw?","Maxilla","Mandible","Zygomatic","Temporal","The mandible forms the lower jaw.",1],
 [2,"What does homeostasis maintain?","Stable internal conditions","Tooth position","Bone shape only","External temperature","Homeostasis regulates internal conditions within appropriate ranges.",0],
 [2,"A nerve impulse primarily involves changes in what?","Membrane potential","Bone density","Blood group","Tooth shape","Action potentials involve changes in membrane potential.",0],
 [3,"What is the main role of an enzyme?","Store oxygen","Catalyse a reaction","Form enamel","Transport blood","Enzymes accelerate chemical reactions.",1],
 [4,"Which property describes a material’s ability to withstand stress before failure?","Colour","Strength","Odour","Taste","Strength relates to the ability to withstand applied stress.",1],
 [5,"Which cells are commonly prominent early in acute inflammation?","Neutrophils","Erythrocytes","Osteocytes","Adipocytes","Neutrophils often predominate early in acute inflammation.",0],
 [6,"A biofilm is best described as what?","A mineral only","A structured microbial community","A virus particle","A type of bone","Biofilms are microbial communities attached to a surface within a matrix.",1],
 [7,"Which term refers to movement of a drug into circulation?","Excretion","Absorption","Distribution","Metabolism","Absorption is the movement of a drug into systemic circulation.",1],
 [8,"Which description is useful when documenting an oral lesion?","Site and appearance","Student age only","Clinic colour","Appointment length","Site and appearance are core descriptive features.",0],
 [9,"Prevalence measures what?","New cases only","Proportion with a condition","Treatment cost","Number of dentists","Prevalence is the proportion of a population with a condition at a specified time or period.",1],
 [10,"Why is medical history relevant to oral assessment?","It provides systemic context","It replaces examination","It determines tooth colour","It measures occlusion","Medical history supplies context for oral assessment.",0],
 [11,"What does denture retention resist?","Movement toward tissues","Removal along the path of insertion","Colour change","Material setting","Retention resists dislodgement along the path of insertion.",1],
 [12,"Which structure connects root cementum to alveolar bone?","Enamel","Periodontal ligament","Pulp","Gingival epithelium","The periodontal ligament connects cementum and alveolar bone.",1],
 [13,"Occlusion concerns the relationship between what?","Contacting teeth","Salivary glands","Skin layers","Nerve fibres","Occlusion describes relationships between teeth when they contact.",0],
 [14,"Which organ pumps blood through the circulation?","Lung","Heart","Liver","Kidney","The heart pumps blood through the circulation.",1],
 [15,"Which phase follows haemostasis in the usual wound-healing sequence?","Inflammation","Remodelling","Eruption","Mineralisation","Inflammation follows haemostasis.",0],
 [16,"Which structure is part of the maxillofacial region?","Femur","Mandible","Tibia","Radius","The mandible is part of the maxillofacial region.",1],
 [17,"What does the pulp chamber contain?","Enamel only","Soft connective tissue","Alveolar bone","Cementum only","The pulp chamber contains dental pulp.",1],
 [18,"How many teeth are in the complete primary dentition?","20","24","28","32","The complete primary dentition has 20 teeth.",0]
];
const CASES = [
 {title:"Recognising tooth tissue",subject:0,story:"A histology slide shows a highly mineralised outer layer covering the crown.",q:"Which tissue is being described?",options:["Cementum","Enamel","Pulp"],answer:1,why:"Enamel covers the anatomical crown."},
 {title:"Reading a survey",subject:9,story:"A college survey finds that 40 of 200 students have a condition on the survey date.",q:"What is the prevalence in this group?",options:["20%","40%","5%"],answer:0,why:"40 divided by 200 is 0.20, or 20%."},
 {title:"Supporting structures",subject:12,story:"A diagram shows fibres running between the tooth root and surrounding alveolar bone.",q:"Which structure contains these fibres?",options:["Enamel","Periodontal ligament","Pulp chamber"],answer:1,why:"The periodontal ligament connects cementum and alveolar bone."}
];
const ANATOMY = [
 ["Enamel","The highly mineralised covering of the anatomical crown."],
 ["Dentin","The tissue beneath enamel and cementum that forms most of the tooth."],
 ["Pulp","Soft connective tissue containing blood vessels and nerves."],
 ["Cementum","The mineralised tissue covering the anatomical root."],
 ["Periodontal ligament","Connective tissue between root cementum and alveolar bone."]
];
