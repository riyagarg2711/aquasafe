type FAQItem = {
  question: string;
  answer: string;
};

type FAQGroup = {
  title: string;
  items: FAQItem[];
};

export const faqData: FAQGroup[] = [
  {
    title: "Products & Technology",
    items: [
      {
        question: "What types of products does AquaSafe Technologies offer?",
        answer:
          "We offer a complete range of water treatment safety equipment including Water Analyzers, Chlorinators, Auto Switchover Systems, Chlorine Leak Detectors, Dry Scrubbers, Shutoff Valves, and more—all engineered for chlorine-based disinfection systems.",
      },
      {
        question: "Are AquaSafe Technologies products compatible with existing systems?",
        answer:
          "Yes. Our equipment is designed for seamless integration into most existing water treatment infrastructures. We also offer customized solutions based on site requirements.",
      },
      {
        question: "What is a Dry Scrubber and why is it important?",
        answer:
          "A Dry Scrubber is the first line of defense against chlorine gas leaks. It uses a non-toxic, solid media to safely convert harmful chlorine gas into stable, harmless salts, making the system safe, reliable, and low-maintenance.",
      },
    ],
  },
  {
    title: "Installation & Support",
    items: [
      {
        question: "Do you offer installation services?",
        answer:
          "Yes, we provide complete installation services. Our trained engineers handle system setup, calibration, and testing to ensure reliable operation from day one.",
      },
      {
        question: "How long does installation take?",
        answer:
          "Installation time depends on the system size and site conditions. However, most standard setups are completed within 2–3 days.",
      },
      {
        question: "Do you provide training after installation?",
        answer:
          "Absolutely. We provide on-site training to your staff, covering operation, safety protocols, maintenance, and emergency response procedures.",
      },
    ],
  },
  {
    title: "Safety & Compliance",
    items: [
      {
        question: "How do AquaSafe Technologies systems improve safety?",
        answer:
          "Our systems include real-time gas detection, automatic shutoff valves, and emergency response mechanisms that significantly reduce the risk of chlorine exposure and ensure compliance with safety standards.",
      },
      {
        question: "Are AquaSafe Technologies systems compliant with regulatory standards?",
        answer:
          "Yes, our equipment is designed and built in compliance with national and international water safety regulations and environmental guidelines.",
      },
    ],
  },
  {
    title: "Pricing & Maintenance",
    items: [
      {
        question: "What is the cost of a complete AquaSafe Technologies setup?",
        answer:
          "Costs vary depending on the site size, configuration, and product requirements. We provide tailored quotations after a basic site assessment.",
      },
      {
        question: "How often is maintenance required?",
        answer:
          "Our systems are low-maintenance, but we recommend routine inspections every 6–12 months for optimal performance. We also offer annual maintenance contracts.",
      },
      {
        question: "Do you offer after-sales support?",
        answer:
          "Yes. We offer responsive customer service, technical support, and spare parts availability to ensure smooth long-term operation.",
      },
    ],
  },
  {
    title: "Contact & Assistance",
    items: [
      {
        question: "How can I get started with AquaSafe Technologies?",
        answer:
          "Simply contact us through our website, email, or phone. Our team will schedule a site visit or consultation to understand your needs and recommend the best solution.",
      },
    ],
  },
];
