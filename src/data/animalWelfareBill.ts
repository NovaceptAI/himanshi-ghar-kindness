// Animal Welfare Bill 2025 - Document Structure and Content
export interface DocumentPage {
  id: number;
  title: string;
  section: string;
  content: string;
  subsections?: string[];
  pageType: 'cover' | 'toc' | 'chapter' | 'section' | 'appendix';
}

export interface DocumentSection {
  id: string;
  title: string;
  pages: number[];
  color: string;
  icon: string;
  description: string;
}

export const documentSections: DocumentSection[] = [
  {
    id: 'cover',
    title: 'Cover & Introduction',
    pages: [1, 2, 3],
    color: '#3B82F6',
    icon: 'BookOpen',
    description: 'Document title, overview and introduction to animal welfare legislation'
  },
  {
    id: 'definitions',
    title: 'Definitions & Scope',
    pages: [4, 5, 6],
    color: '#10B981',
    icon: 'FileText',
    description: 'Legal definitions and scope of animal welfare protection'
  },
  {
    id: 'rights',
    title: 'Animal Rights & Protections',
    pages: [7, 8, 9, 10, 11],
    color: '#F59E0B',
    icon: 'Shield',
    description: 'Fundamental rights and protections for animals'
  },
  {
    id: 'welfare',
    title: 'Welfare Standards',
    pages: [12, 13, 14, 15],
    color: '#EF4444',
    icon: 'Heart',
    description: 'Standards for animal care, housing, and treatment'
  },
  {
    id: 'enforcement',
    title: 'Enforcement & Penalties',
    pages: [16, 17, 18, 19],
    color: '#8B5CF6',
    icon: 'Scale',
    description: 'Legal enforcement mechanisms and penalty structures'
  },
  {
    id: 'compensation',
    title: 'Compensation Framework',
    pages: [20, 21, 22],
    color: '#06B6D4',
    icon: 'DollarSign',
    description: 'Compensation mechanisms for animal welfare violations'
  },
  {
    id: 'implementation',
    title: 'Implementation',
    pages: [23, 24, 25],
    color: '#84CC16',
    icon: 'Settings',
    description: 'Implementation guidelines and procedures'
  },
  {
    id: 'appendix',
    title: 'Appendices',
    pages: [26, 27, 28],
    color: '#6B7280',
    icon: 'Paperclip',
    description: 'Supporting documents and references'
  }
];

export const documentPages: DocumentPage[] = [
  // Cover & Introduction
  {
    id: 1,
    title: 'Citizens\' Draft Animal Welfare Bill 2025',
    section: 'Cover & Introduction',
    pageType: 'cover',
    content: `
# Citizens' Draft Animal Welfare Bill 2025
## With Compensation Framework

**A Comprehensive Legislation for Animal Protection in India**

---

**Prepared by:**
Citizens' Committee for Animal Welfare Reform

**Date:** October 2025

**Version:** Final Draft with Compensation Provisions

---

This document presents a citizen-drafted comprehensive animal welfare bill designed to strengthen India's animal protection laws, establish clear welfare standards, and create robust enforcement mechanisms with appropriate compensation frameworks for violations.
    `
  },
  {
    id: 2,
    title: 'Executive Summary',
    section: 'Cover & Introduction',
    pageType: 'section',
    content: `
# Executive Summary

The Citizens' Draft Animal Welfare Bill 2025 represents a comprehensive overhaul of India's animal protection framework. This legislation addresses critical gaps in current animal welfare laws while establishing modern, science-based standards for animal care and protection.

## Key Objectives:

1. **Strengthen Legal Framework**: Modernize animal protection laws to reflect contemporary understanding of animal welfare
2. **Establish Clear Standards**: Define specific welfare requirements for different categories of animals
3. **Create Enforcement Mechanisms**: Implement robust systems for monitoring and enforcement
4. **Compensation System**: Establish fair compensation for animal welfare violations
5. **Prevention Focus**: Emphasize prevention of cruelty rather than just punishment after harm

## Major Provisions:

- Recognition of fundamental animal rights
- Comprehensive welfare standards for domestic, farm, and wild animals
- Strengthened penalties for animal cruelty
- Mandatory compensation for animal suffering
- Enhanced enforcement powers for authorities
- Public participation in animal welfare monitoring

This bill aims to position India as a global leader in animal welfare legislation while balancing cultural sensitivities and practical implementation challenges.
    `
  },
  {
    id: 3,
    title: 'Table of Contents',
    section: 'Cover & Introduction',
    pageType: 'toc',
    content: `
# Table of Contents

## Chapter 1: Preliminary
1.1 Short Title and Commencement .......................... 4
1.2 Definitions ................................................ 4
1.3 Scope and Application .................................... 5

## Chapter 2: Fundamental Principles
2.1 Animal Rights Declaration ............................... 7
2.2 Five Freedoms Framework ................................. 8
2.3 Duty of Care ............................................ 9

## Chapter 3: Welfare Standards
3.1 Housing and Environment ................................. 12
3.2 Nutrition and Water ..................................... 13
3.3 Health and Veterinary Care .............................. 14
3.4 Behavioral Needs ........................................ 15

## Chapter 4: Prohibited Acts
4.1 Cruelty Definitions ..................................... 16
4.2 Specific Prohibitions ................................... 17
4.3 Exceptions and Exemptions ............................... 18

## Chapter 5: Enforcement
5.1 Enforcement Authorities ................................. 19
5.2 Investigation Powers .................................... 20
5.3 Prosecution Procedures .................................. 21

## Chapter 6: Compensation
6.1 Compensation Principles ................................. 22
6.2 Assessment Framework .................................... 23
6.3 Payment Mechanisms ...................................... 24

## Chapter 7: Implementation
7.1 Transition Provisions ................................... 25
7.2 Training and Capacity Building .......................... 26
7.3 Monitoring and Review ................................... 27

## Appendices
Appendix A: Enforcement Forms ............................... 28
Appendix B: Compensation Tables ............................. 29
Appendix C: References ...................................... 30
    `
  },
  // Definitions & Scope
  {
    id: 4,
    title: 'Chapter 1: Preliminary - Definitions',
    section: 'Definitions & Scope',
    pageType: 'chapter',
    content: `
# Chapter 1: Preliminary

## 1.1 Short Title and Commencement

(1) This Act may be called the **Animal Welfare Act, 2025**.

(2) It shall come into force on such date as the Central Government may, by notification in the Official Gazette, appoint.

## 1.2 Definitions

In this Act, unless the context otherwise requires:

**(a) "Animal"** means any living creature other than a human being and includes:
- All vertebrate animals
- Cephalopods (octopus, squid, cuttlefish)
- Decapod crustaceans (crabs, lobsters, prawns)

**(b) "Animal Welfare"** means the physical and mental state of an animal in relation to the conditions in which it lives and dies, encompassing the Five Freedoms.

**(c) "Cruelty"** means any act or omission that causes unnecessary pain, suffering, distress, or lasting harm to an animal, including:
- Physical violence or abuse
- Neglect of basic needs
- Confinement in inadequate conditions
- Subjection to procedures causing avoidable pain

**(d) "Custodian"** means any person having charge, control, or custody of an animal, whether as owner, possessor, or otherwise.

**(e) "Five Freedoms"** means:
1. Freedom from hunger, thirst, and malnutrition
2. Freedom from discomfort
3. Freedom from pain, injury, and disease
4. Freedom to express normal behavior
5. Freedom from fear and distress

**(f) "Inspector"** means a person appointed as an Animal Welfare Inspector under this Act.

**(g) "Veterinarian"** means a person registered under the Veterinary Council of India Act.
    `
  },
  {
    id: 5,
    title: 'Scope and Application',
    section: 'Definitions & Scope',
    pageType: 'section',
    content: `
## 1.3 Scope and Application

### 1.3.1 Territorial Application

This Act applies to:
- All territories of India including Union Territories
- Indian vessels and aircraft in international waters/airspace
- Indian nationals abroad in relation to animals under their control

### 1.3.2 Categories of Animals Covered

**(a) Domestic Animals:**
- Companion animals (dogs, cats, birds, etc.)
- Working animals (horses, bullocks, camels, etc.)
- Animals kept for recreational purposes

**(b) Farm Animals:**
- Livestock for food production
- Dairy animals
- Poultry
- Aquaculture species

**(c) Wild Animals:**
- Free-ranging wildlife
- Captive wild animals in zoos, circuses, research facilities
- Rescued and rehabilitated wildlife

**(d) Laboratory Animals:**
- Animals used for scientific research
- Animals used for testing and education
- Breeding animals for research purposes

### 1.3.3 Jurisdictional Authority

- **Central Government**: Policy formulation, inter-state matters, international obligations
- **State Governments**: Implementation, enforcement, local regulations
- **Local Authorities**: Day-to-day enforcement, rescue operations, awareness programs

### 1.3.4 Integration with Existing Laws

This Act supplements and strengthens:
- Prevention of Cruelty to Animals Act, 1960
- Wildlife Protection Act, 1972
- Environment Protection Act, 1986
- Various state animal welfare regulations
    `
  },
  {
    id: 6,
    title: 'Legal Framework Integration',
    section: 'Definitions & Scope',
    pageType: 'section',
    content: `
## 1.4 Legal Framework Integration

### 1.4.1 Relationship with Constitutional Provisions

This Act implements the constitutional mandate under:

**Article 48A**: "The State shall endeavour to protect and improve the environment and to safeguard the forests and wild life of the country."

**Article 51A(g)**: "It shall be the duty of every citizen of India to protect and improve the natural environment including forests, lakes, rivers and wild life, and to have compassion for living creatures."

### 1.4.2 International Commitments

This legislation aligns with:
- Universal Declaration on Animal Welfare
- World Organisation for Animal Health (OIE) standards
- Convention on International Trade in Endangered Species (CITES)
- Convention on Biological Diversity
- UN Sustainable Development Goals

### 1.4.3 Precedence and Hierarchy

**(1) Precedence Rules:**
- This Act prevails over inconsistent state laws
- Specific provisions override general provisions
- Later amendments supersede earlier provisions

**(2) Conflict Resolution:**
- Courts shall interpret laws to maximize animal protection
- Benefit of doubt shall favor animal welfare
- Economic considerations shall not override basic welfare needs

### 1.4.4 Amendment and Review

**(1) Regular Review:**
- Comprehensive review every 5 years
- Annual assessment of implementation effectiveness
- Incorporation of scientific advances and best practices

**(2) Stakeholder Participation:**
- Public consultation for major amendments
- Expert committee recommendations
- International best practice integration
    `
  },
  // Animal Rights & Protections (continuing with more pages...)
  {
    id: 7,
    title: 'Chapter 2: Fundamental Principles',
    section: 'Animal Rights & Protections',
    pageType: 'chapter',
    content: `
# Chapter 2: Fundamental Principles

## 2.1 Animal Rights Declaration

### 2.1.1 Recognition of Sentience

**(1) Recognition:** This Act recognizes that animals are sentient beings capable of experiencing pain, suffering, distress, and positive emotions.

**(2) Legal Status:** Animals shall be recognized as beings with inherent value, not merely property or commodities.

**(3) Fundamental Rights:** Every animal shall have the following fundamental rights:

**a) Right to Life:** Animals have the right to live free from unnecessary killing, subject to lawful exceptions for food, protection of human life, and humane euthanasia.

**b) Right to Physical Integrity:** Animals have the right to be free from physical harm, mutilation, and unnecessary medical procedures.

**c) Right to Mental Well-being:** Animals have the right to be free from psychological distress and to express natural behaviors.

**d) Right to Appropriate Environment:** Animals have the right to live in conditions suitable to their species-specific needs.

### 2.1.2 Balancing Considerations

While recognizing animal rights, this Act acknowledges:
- Legitimate human needs and cultural practices
- Traditional livelihoods dependent on animals
- Religious and cultural sensitivities
- Scientific and medical necessity

### 2.1.3 Progressive Implementation

Rights recognition shall be implemented progressively:
- Immediate protection from gross cruelty
- Gradual improvement of housing and care standards
- Long-term transformation of human-animal relationships
    `
  },
  {
    id: 8,
    title: 'Five Freedoms Framework',
    section: 'Animal Rights & Protections',
    pageType: 'section',
    content: `
## 2.2 Five Freedoms Framework

### 2.2.1 Freedom from Hunger, Thirst and Malnutrition

**Standards Required:**
- Access to fresh water at all times
- Nutritionally appropriate diet for species and life stage
- Regular feeding schedules appropriate to species needs
- Freedom from forced feeding or starvation

**Implementation Measures:**
- Minimum space allowances for feeding
- Water quality standards
- Species-specific nutritional guidelines
- Emergency feeding protocols during disasters

### 2.2.2 Freedom from Discomfort

**Environmental Standards:**
- Appropriate shelter from weather extremes
- Adequate space for normal movement and posture
- Comfortable resting areas
- Protection from hazards and dangers

**Species-Specific Requirements:**
- Temperature control for vulnerable species
- Appropriate substrates and bedding
- Lighting conditions matching natural patterns
- Noise control in sensitive environments

### 2.2.3 Freedom from Pain, Injury and Disease

**Healthcare Obligations:**
- Prompt veterinary attention for injuries and illness
- Preventive healthcare including vaccinations
- Pain management for necessary procedures
- Humane euthanasia when suffering cannot be alleviated

**Prohibited Practices:**
- Causing unnecessary pain through poor handling
- Neglecting obvious signs of injury or disease
- Using painful methods when humane alternatives exist
- Denying veterinary care for economic reasons
    `
  },
  {
    id: 9,
    title: 'Behavioral Freedom and Duty of Care',
    section: 'Animal Rights & Protections',
    pageType: 'section',
    content: `
### 2.2.4 Freedom to Express Normal Behavior

**Behavioral Requirements:**
- Sufficient space for natural movement and exercise
- Social contact with own species where appropriate
- Environmental enrichment to stimulate natural behaviors
- Freedom from excessive confinement

**Species-Specific Provisions:**
- Social animals must have appropriate companionship
- Solitary species must have private spaces
- Opportunities for play, exploration, and mental stimulation
- Breeding behaviors in appropriate circumstances

### 2.2.5 Freedom from Fear and Distress

**Psychological Welfare:**
- Protection from frightening or stressful situations
- Gentle handling and interaction methods
- Predictable routines and environments
- Gradual introduction to new situations

**Training and Handling Standards:**
- Use of positive reinforcement methods
- Prohibition of intimidation and force-based training
- Qualified handler requirements for working animals
- Stress reduction protocols during transport and handling

## 2.3 Duty of Care

### 2.3.1 General Duty

Every person responsible for an animal has a duty to:
- Take reasonable steps to ensure the animal's welfare needs are met
- Prevent suffering and promote positive welfare
- Seek appropriate advice when uncertain about care requirements
- Report suspected welfare violations to authorities

### 2.3.2 Standard of Care

The duty of care requires:
- Knowledge of the animal's needs
- Regular monitoring of the animal's condition
- Prompt action to address welfare problems
- Continuous improvement of care standards
    `
  },
  {
    id: 10,
    title: 'Special Protections',
    section: 'Animal Rights & Protections',
    pageType: 'section',
    content: `
## 2.4 Special Protections

### 2.4.1 Young Animals

**Enhanced Protection for:**
- Newborn and juvenile animals
- Orphaned animals requiring special care
- Animals being weaned from mothers
- Animals in breeding and reproductive phases

**Specific Requirements:**
- Minimum age restrictions for separation from mothers
- Enhanced nutritional and environmental requirements
- Specialized veterinary care protocols
- Protection from exploitation in entertainment or work

### 2.4.2 Elderly and Infirm Animals

**Special Considerations:**
- Modified care requirements for aging animals
- Pain management for chronic conditions
- Humane end-of-life decisions
- Dignity in final stages of life

### 2.4.3 Working Animals

**Protection Standards:**
- Appropriate work loads and rest periods
- Proper equipment and harnesses
- Regular health monitoring
- Retirement provisions for aged working animals

**Prohibited Practices:**
- Overloading beyond physical capacity
- Working sick or injured animals
- Using inappropriate or harmful equipment
- Abandonment after useful working life

### 2.4.4 Animals in Entertainment

**Welfare Requirements:**
- Species-appropriate housing and care
- Professional training using humane methods
- Regular veterinary oversight
- Enrichment programs for mental stimulation

**Restrictions:**
- Prohibition of performances causing distress
- Limitation on travel and exhibition schedules
- Requirements for trained animal handlers
- Emergency response protocols
    `
  },
  {
    id: 11,
    title: 'Emergency Provisions',
    section: 'Animal Rights & Protections',
    pageType: 'section',
    content: `
## 2.5 Emergency Provisions

### 2.5.1 Immediate Intervention Authority

**When Authorized:**
- Animals in immediate danger of death or serious injury
- Severe neglect causing obvious suffering
- Emergency situations requiring rapid response
- Natural disasters affecting animal populations

**Intervention Powers:**
- Immediate removal of animals from dangerous situations
- Emergency veterinary treatment at owner's expense
- Temporary placement in protective custody
- Coordination with disaster response agencies

### 2.5.2 Emergency Care Standards

**Minimum Requirements:**
- Immediate stabilization of medical conditions
- Provision of basic needs (food, water, shelter)
- Stress reduction measures during emergency care
- Documentation of condition and treatment provided

### 2.5.3 Natural Disaster Response

**Preparedness Requirements:**
- Emergency response plans for animal-keeping facilities
- Evacuation procedures including animals
- Emergency supply reserves for animals
- Coordination with animal welfare organizations

**Response Protocols:**
- Rapid assessment of animal welfare needs
- Prioritization of rescue efforts
- Temporary sheltering arrangements
- Medical triage and treatment systems

### 2.5.4 Legal Protections for Rescuers

**Good Samaritan Provisions:**
- Legal protection for citizens providing emergency animal aid
- Reimbursement for reasonable emergency expenses
- Immunity from prosecution for property damage during rescue
- Recognition and support for volunteer rescue efforts

**Professional Responder Authority:**
- Enhanced powers for trained animal welfare officers
- Access to properties during emergencies
- Authority to coordinate multi-agency responses
- Legal backing for enforcement actions
    `
  },
  // Welfare Standards
  {
    id: 12,
    title: 'Chapter 3: Welfare Standards - Housing',
    section: 'Welfare Standards',
    pageType: 'chapter',
    content: `
# Chapter 3: Welfare Standards

## 3.1 Housing and Environment

### 3.1.1 General Housing Requirements

**Minimum Space Standards:**
- Sufficient space for animals to stand, lie down, turn around, and stretch
- Species-specific space requirements based on scientific research
- Separate areas for feeding, resting, and elimination where appropriate
- Access to outdoor areas for species that benefit from outdoor access

**Environmental Controls:**
- Temperature control appropriate to species needs
- Adequate ventilation without harmful drafts
- Natural or artificial lighting following circadian rhythms
- Protection from extreme weather conditions

### 3.1.2 Substrate and Bedding

**Requirements:**
- Clean, dry, and comfortable bedding materials
- Non-toxic and species-appropriate substrates
- Regular cleaning and replacement schedules
- Drainage to prevent accumulation of waste and moisture

### 3.1.3 Enrichment Standards

**Environmental Enrichment:**
- Species-appropriate toys and objects for mental stimulation
- Opportunities for natural behaviors (perching, nesting, foraging)
- Social enrichment for gregarious species
- Rotation and variety in enrichment items

**Prohibited Housing Conditions:**
- Continuous confinement without exercise
- Housing in areas with excessive noise or disturbance
- Overcrowding beyond prescribed limits
- Use of restraint devices except for specific veterinary procedures
    `
  },
  {
    id: 13,
    title: 'Nutrition and Health Standards',
    section: 'Welfare Standards',
    pageType: 'section',
    content: `
## 3.2 Nutrition and Water

### 3.2.1 Feeding Requirements

**Nutritional Standards:**
- Species-appropriate diet meeting all nutritional needs
- Age and life-stage specific nutritional requirements
- Regular feeding schedules suited to species behavior
- Fresh, uncontaminated food sources

**Water Provision:**
- Continuous access to clean, fresh water
- Multiple water sources for group-housed animals
- Regular monitoring of water quality
- Emergency water supplies during system failures

### 3.2.2 Special Dietary Needs

**Young Animals:**
- Species-appropriate milk or milk replacers for nursing animals
- Gradual transition to solid foods at appropriate age
- Enhanced nutritional support during growth phases

**Elderly or Sick Animals:**
- Modified diets for animals with health conditions
- Easier to digest foods for elderly animals
- Nutritional supplements as recommended by veterinarians

## 3.3 Health and Veterinary Care

### 3.3.1 Preventive Healthcare

**Mandatory Provisions:**
- Regular health examinations by qualified veterinarians
- Vaccination programs appropriate to species and location
- Parasite prevention and control measures
- Dental care for species requiring it

**Health Monitoring:**
- Daily observation for signs of illness or distress
- Record keeping of health status and treatments
- Prompt isolation of sick animals when necessary
- Emergency response procedures for health crises
    `
  },
  {
    id: 14,
    title: 'Enforcement Mechanisms',
    section: 'Enforcement & Penalties',
    pageType: 'chapter',
    content: `
# Chapter 5: Enforcement

## 5.1 Enforcement Authorities

### 5.1.1 Animal Welfare Inspectors

**Appointment and Qualifications:**
- Appointed by State Governments with central guidance
- Minimum qualifications including veterinary or animal science background
- Regular training on animal welfare assessment and law enforcement
- Certification and re-certification requirements

**Powers and Duties:**
- Authority to inspect premises where animals are kept
- Power to examine animals and assess welfare conditions
- Authority to issue improvement notices for welfare violations
- Power to remove animals in cases of severe neglect or cruelty

### 5.1.2 Animal Welfare Committees

**Composition:**
- Representatives from veterinary profession
- Animal welfare organization representatives
- Government officials
- Public representatives with animal welfare expertise

**Functions:**
- Review welfare standards and recommend improvements
- Assess serious welfare violation cases
- Provide guidance on policy implementation
- Monitor effectiveness of enforcement activities

## 5.2 Investigation Powers

### 5.2.1 Inspection Procedures

**Routine Inspections:**
- Scheduled inspections of animal-keeping facilities
- Random spot checks for compliance monitoring
- Risk-based inspection prioritization
- Documentation and reporting requirements

**Emergency Inspections:**
- Immediate response to welfare emergency reports
- Authority to enter premises without advance notice
- Power to take immediate protective action for animals
- Coordination with law enforcement agencies when necessary
    `
  },
  {
    id: 15,
    title: 'Compensation Framework',
    section: 'Compensation Framework',
    pageType: 'chapter',
    content: `
# Chapter 6: Compensation

## 6.1 Compensation Principles

### 6.1.1 Right to Compensation

**Entitlement:**
Animals suffering from welfare violations are entitled to compensation for:
- Medical treatment and rehabilitation costs
- Pain and suffering endured
- Lost opportunities for normal life expression
- Costs of temporary or permanent care arrangements

### 6.1.2 Assessment Methodology

**Factors for Consideration:**
- Severity and duration of welfare violation
- Species-specific impact assessment
- Veterinary treatment costs incurred
- Long-term rehabilitation requirements
- Prevention of future violations

**Assessment Process:**
- Independent veterinary assessment
- Animal behavior specialist evaluation
- Calculation using standardized compensation tables
- Appeal mechanisms for disputed assessments

## 6.2 Compensation Fund

### 6.2.1 Fund Establishment

**Sources of Funding:**
- Penalties collected from welfare violations
- Government budget allocations
- Voluntary contributions from animal welfare organizations
- Corporate social responsibility contributions

**Fund Management:**
- Independent board with veterinary and legal expertise
- Transparent financial management and reporting
- Regular auditing and public accountability
- Priority allocation for emergency animal welfare needs

### 6.2.2 Payment Procedures

**Compensation Distribution:**
- Direct payment for veterinary care and rehabilitation
- Support for approved animal welfare organizations
- Funding for improved housing and care facilities
- Emergency response fund for natural disasters affecting animals
    `
  },
  {
    id: 16,
    title: 'Implementation Timeline',
    section: 'Implementation',
    pageType: 'chapter',
    content: `
# Chapter 7: Implementation

## 7.1 Transition Provisions

### 7.1.1 Phase-wise Implementation

**Phase 1 (Months 1-6): Foundation**
- Establishment of enforcement agencies and training programs
- Development of detailed welfare standards and guidelines
- Creation of compensation fund and assessment procedures
- Public awareness and education campaigns

**Phase 2 (Months 7-18): Core Implementation**
- Full deployment of inspection and enforcement systems
- Implementation of welfare standards for high-priority sectors
- Compensation system operational for serious violations
- Monitoring and feedback systems established

**Phase 3 (Months 19-36): Full Implementation**
- Complete coverage of all animal categories and sectors
- Advanced welfare standards implementation
- Regular review and improvement cycles
- International best practice integration

### 7.1.2 Compliance Support

**Transition Support for Animal Keepers:**
- Technical guidance for compliance with new standards
- Financial assistance for necessary facility improvements
- Training programs for animal care staff
- Gradual enforcement approach for minor violations

## 7.2 Monitoring and Review

### 7.2.1 Performance Monitoring

**Key Performance Indicators:**
- Reduction in reported animal welfare violations
- Improvement in animal welfare assessment scores
- Effectiveness of compensation and rehabilitation programs
- Public awareness and compliance levels

**Regular Reporting:**
- Annual reports on implementation progress
- Public availability of welfare statistics and trends
- Regular stakeholder consultations and feedback
- International reporting on animal welfare improvements
    `
  }
];

export const getTotalPages = (): number => documentPages.length;

export const getPageById = (id: number): DocumentPage | undefined => 
  documentPages.find(page => page.id === id);

export const getPagesBySection = (sectionId: string): DocumentPage[] => {
  const section = documentSections.find(s => s.id === sectionId);
  if (!section) return [];
  return documentPages.filter(page => section.pages.includes(page.id));
};

export const getSectionByPageId = (pageId: number): DocumentSection | undefined => {
  return documentSections.find(section => section.pages.includes(pageId));
};
