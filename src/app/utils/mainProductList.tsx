import scrubber1 from "../../../public/images/products/scrubber/scrubber1.png";
import scrubber2 from "../../../public/images/products/scrubber/scrubber2.png";
import scrubber3 from "../../../public/images/products/scrubber/scrubber3.jpg";
import shutoff1 from "../../../public/images/products/shutoffValve/shutoffValve1.png";
import shutoff2 from "../../../public/images/products/shutoffValve/shutoffValve2.png";
import shutoff3 from "../../../public/images/products/shutoffValve/shutoffValve3.png";
import shutoff4 from "../../../public/images/products/shutoffValve/shutoffValve4.png";
import shutoff5 from "../../../public/images/products/shutoffValve/shutoffValve5.png";
import analyzer1 from "../../../public/images/products/analyzer/analyzer1.png";
import analyzer2 from "../../../public/images/products/analyzer/analyzer2.png";
import analyzer3 from "../../../public/images/products/analyzer/analyzer3.png";
import leakDetector from "../../../public/images/products/leakDetector/leakDetector1.png";
import switchOver1 from "../../../public/images/products/switchOver/switchOver1.png";
import switchOver2 from "../../../public/images/products/switchOver/switchOver2.png";
import switchOver3 from "../../../public/images/products/switchOver/switchOver3.png";
import chlorinGas1 from "../../../public/images/products/chlorineGas/chlorinGas1.jpg";

export const mainProductList = [
  {
    id: 1,
    slug: "hydro-series-chloroscrub-ultra",
    name: "Hydro-Series - Chloroscrub Ultra",
    desc: "Our Emergency Chlorine Gas Dry Scrubber is engineered as a first line of defense against unexpected or sudden chlorine gas releases. Unlike traditional wet scrubber systems, the dry scrubber uses a proprietary, non‐toxic adsorbent media that permanently converts chlorine into stable salts. This results in a system that is safer, more reliable, and far easier to maintain",
    prodImg: [scrubber1, scrubber3, scrubber2],
    tabs: {
      Overview: (
        <>
          Our Emergency <strong>Chlorine Gas Dry Scrubber</strong> is engineered
          as a first line of defense against unexpected or sudden chlorine gas
          releases. Unlike traditional wet scrubber systems, the dry scrubber
          uses a proprietary, non‐toxic adsorbent media that permanently
          converts chlorine into stable salts. This results in a system that is
          safer, more reliable, and far easier to maintain
        </>
      ),

      Features: [
        {
          title: "Automated Activation",
          desc: "Integrates seamlessly with compatible chlorine gas leak detectors.Automatically starts scrubbing upon alarm initiation—no human intervention required during an emergency.",
        },
        {
          title: "Single Moving Part (Blower)",
          desc: "Minimizes mechanical complexity and reduces the likelihood of failure.Simplifies maintenance—no pumps or rotating discs to service.",
        },
        {
          title: "High Scrubbing Capacity",
          desc: "Capable of scrubbing chlorine gas at a load rate exceeding  2 kg/min with removal efficiency of more than 99%",
        },
        {
          title: "Wide Operating Envelope",
          desc: "Operates reliably in ambient temperatures from –40 °F to 125 °F Functional in relative humidities ranging from 10% to 95%",
        },
        {
          title: "Low Maintenance",
          desc: "Visual inspection to verify remaining media capacity, Media replacement only required after a chlorine gas event; no routine chemical additions",
        },
        {
          title: "Cost-Effective",
          desc: "Significantly lower operational costs compared to wet scrubber systems",
        },
      ],
      Specifications: {
        header: ["Specification", "Details"],
        content: [
          ["Model Number", "HydroSeries Chlorscrub Ultra"],
          [
            "Application",
            "Chlorine Gas Neutralization using dry media in case of any chlorine gas leakage/emergency",
          ],
          ["Maximum Scrubbing Capacity", "2 kg(4.4 lb) Cl₂/min"],
          ["Cl₂ Removal Efficiency  (Exhaust)", "> 99%"],
          [
            "Media Type",
            "Proprietary dry media‐based adsorbent pellets (non‐toxic)",
          ],
          ["Airflow (Nominal)", "1400 CFM"],
          ["Operating Temperature Range", "–40 °F to 125 °F (–40 °C to 52 °C)"],
          ["Operating Humidity", "10% to 95% RH"],
          ["Range", ""],
          [
            "Blower Motor",
            "3 P TEFC, 220/230 VAC, 3-phase, 60 Hz (optional 380/415 VAC, 50 Hz) 2800RPM0",
          ],
          ["Power Consumption", "2.2 kW (peak during startup)"],
          [
            "Control Panel",
            "NEMA 4X stainless‐steel enclosure, local/remote activation logic",
          ],
          [
            "Automation Interface",
            "5 A @ 250 VAC relay contacts for “Alarm” connection",
          ],
          ["Weight (Empty Unit)", "550 lb (250 kg)"],
          ["Weight (Full of Media)", "3,300 lb (1500 kg)"],
          [
            "Construction Materials",
            "Mild steel body; carbon steel skid; epoxy paint coated exterior",
          ],
          [
            "Warranty",
            "12 months on workmanship and materials (excluding media)",
          ],
        ],
      },
      "Installation Requirement": [
        {
          title: "Power Supply",
          desc: "Standard electrical connection for blower operation.",
        },
        {
          title: "Ventilation",
          desc: "Proper air intake and discharge positioning.",
        },
        {
          title: "Detector Integration",
          desc: "Compatible with most chlorine gas leak detection systems.",
        },
        {
          title: "Accessibility",
          desc: "Easy access for quarterly inspections and media replacement.",
        },
        {
          title: "Supported Cylinder Size",
          desc: " System designed for 100 kg chlorine cylinders",
        },
      ],
      "Operation Modes": [
        {
          title: "Manual Activation",
          desc: "Direct operator control for planned operations.",
        },
        {
          title: "Automatic Mode",
          desc: "Sensor-triggered activation during emergency situations.",
        },
      ],
    },
  },
  {
    id: 2,
    slug: "water-analyzer",
    name: "Water Analyzer",
    prodImg: [analyzer1, analyzer2, analyzer3],
    desc: "Our Emergency Chlorine Gas Dry Scrubber is engineered as a first line of defense against unexpected or sudden chlorine gas releases. Unlike traditional wet scrubber systems, the dry scrubber uses a proprietary, non‐toxic adsorbent media that permanently converts chlorine into stable salts. This results in a system that is safer, more reliable, and far easier to maintain",
    tabs: {
      Overview: (
        <>
          The Multi-Parameter Online <strong>Water Analyzer</strong> brings
          laboratory-grade accuracy directly to your process or distribution
          line by simultaneously measuring Free Chlorine and Turbidity in real
          time. Utilizing a colorimetric DPD (N,N-diethyl-p-phenylenediamine)
          method for chlorine and multi-angle nephelometric white-light (90°)
          detection for turbidity, this analyzer delivers highly reliable
          readings with self-zero calibration before each cycle. Proprietary
          automatic mixing, bubble elimination, and self-cleaning of the
          measurement chamber ensure consistent performance with minimal
          maintenance. Because it can upload data via IoT to a central
          dashboard, operators gain continuous visibility, instant alerts, and
          automated control-relay outputs whenever a threshold is crossed.
        </>
      ),

      Features: [
        {
          title: "Dual-Parameter Measurement",
          desc: "One enclosure measures Free Chlorine and Turbidity simultaneously, eliminating the cost and footprint of separate analyzers.",
        },
        {
          title: "Self-Zero Calibration",
          desc: "Before each sample cycle, the analyzer performs an automatic zero check to compensate for baseline shifts, ensuring accurate readings across varying water qualities.",
        },
        {
          title: "Automatic Self-Cleaning",
          desc: "Proprietary non-mechanical mixer and self-cleaning routines remove residual reagents or particulates before and after every measurement, reducing drift and downtime.",
        },
        {
          title: "Colorimetric DPD Chemistry",
          desc: "The most widely accepted reference method for chlorine analysis, delivering precise detection down to 10 ppb.",
        },
        {
          title: "Multi-Angle Nephelometry",
          desc: "White-light scattering at 90° yields accurate turbidity readings even at low NTU levels.",
        },
        {
          title: "Low Maintenance Design",
          desc: "Detailed maintenance reminders and alarms alert operators when reagent replacement or routine checks are needed—minimizing unplanned service calls.",
        },
        {
          title: "IoT-Compatible Outputs",
          desc: "Ethernet or cellular (optional) connectivity streams data to a centralized cloud platform. Control relays can be tied into SCADA or PLC systems for automated dosing or alarm logic.",
        },
        {
          title: "Robust Construction",
          desc: "Engineered for 24/7 operation, with a chemically-resistant flow cell and rugged electronics enclosure suitable for indoor and sheltered outdoor installations.",
        },
      ],
      Specifications: {
        header: ["Specification", "Free Chlorine", "Turbidity"],
        content: [
          [
            "Measurement Method",
            "Colorimetric DPD (N,N-diethyl-p-phenylenediamine)",
            "Nephelometric white-light scattering at 90°",
          ],
          ["Measuring Range", "0 – 10 ppm (mg/L)", "0 – 5 NTU"],
          ["Resolution", "0.01 mg/L", "0.01 NTU"],
          [
            "Accuracy",
            "± 5 % of reading or ± 0.01 mg/L (whichever is greater)",
            "± 5 % of reading or ± 0.01 NTU (whichever is greater)",
          ],
          [
            "Repeatability",
            "± 0.01 mg/L (for ≥ 0.1 mg/L)",
            "± 0.01 NTU (for ≥ 0.1 NTU)",
          ],
          ["Detection Limit (Min.)", "0.01 mg/L", "0.01 NTU"],
          [
            "Cycle Time",
            "3 – 10 minutes (user‐selectable based on flow/sample quality)",
            "3 – 10 minutes (synchronized with chlorine cycle)",
          ],
          [
            "Sample Flow Rate",
            "50 – 200 mL/min (per sensor inlet)",
            "50 – 200 mL/min (shared sample stream)",
          ],
          [
            "Reagent Consumption",
            "~ 1 mL DPD reagent per measurement (reagent kits last up to 2 months)",
            "N/A (no reagent required)",
          ],
          [
            "Calibration",
            "Automatic self-zero calibration before each cycle",
            "Automatic self-zero calibration (using deionized water blank)",
          ],
          [
            "Cleaning",
            "Automatic internal mixing & cell rinse before/after each measurement cycle",
            "Automatic blow-back and cell rinse before/after each cycle",
          ],
          ["Operating Temperature Range", "5 °C – 45 °C", "5 °C – 45 °C"],
          [
            "Relative Humidity",
            "0 – 95 % RH (non-condensing)",
            "0 – 95 % RH (non-condensing)",
          ],
          [
            "Power Supply",
            "100 – 240 VAC, 50/60 Hz (± 10 %)",
            "– (integrated in single enclosure)",
          ],
          ["Power Consumption", "< 25 W", "< 25 W (total for both channels)"],
          [
            "Enclosure Rating",
            "IP65 (dust-tight, water jets)",
            "IP65 (shared enclosure)",
          ],
          [
            "Electronic Outputs",
            "4 × 0/4–20 mA analog outputs (isolated); 2 × relay alarms (configurable)",
            "Shared with Free Chlorine channel",
          ],
          [
            "Digital Communication",
            "RS-485 Modbus RTU (standard); Ethernet TCP/IP (optional)",
            "Shared bus on Modbus/Ethernet",
          ],
          [
            "Display",
            "4.3″ TFT color touchscreen (HMI with trend graphs, parameter settings)",
            "Integrated on same HMI panel",
          ],
          [
            "Sampling Valve",
            "Solenoid-driven automatic sample intake (user-programmable intervals)",
            "Shared intake with synchronized timing",
          ],
          ["Weight", "6 kg (approx.)", "6 kg (combined unit)"],
          [
            "Dimensions (WxHxD)",
            "280 × 320 × 180 mm",
            "280 × 320 × 180 mm (single enclosure)",
          ],
          [
            "Communication Protocols",
            "Modbus RTU, Modbus TCP/IP, optional 4G/LTE cellular modem",
            "Same as Free Chlorine channel",
          ],
          [
            "Alarm Functions",
            "High/Low chlorine threshold; sensor fault; reagent low; flow fault",
            "High/Low turbidity threshold; sensor fault; flow fault",
          ],
          [
            "Mounting Options",
            "Wall-mount bracket (included); optional benchtop stand",
            "Wall-mount bracket (included); shares mounting hardware",
          ],
          [
            "Maintenance Interval",
            "Recommended reagent replacement every 8 weeks; sensor cell check every 6 months",
            "Sensor window cleaning every 6 months (automated rinsing between cycles minimizes manual intervention)",
          ],
          [
            "Compliance & Certifications",
            "CE, UL/cUL, EPA-approved DPD method, ISO 9001 (manufacturer certified)",
            "CE, UL/cUL, ISO 9001 (manufacturer certified)",
          ],
          [
            "Operating Pressure Range",
            "0.1 – 0.6 MPa (1 – 6 bar)",
            "0.1 – 0.6 MPa (1 – 6 bar)",
          ],
          ["Sample Temperature Range", "5 °C – 40 °C", "5 °C – 40 °C"],
          [
            "Sample Requirements",
            "Filtered to < 100 µm; free of strong colorants that interfere with DPD assay",
            "Filtered to < 100 µm; free of air bubbles for accurate scattering measurement",
          ],
          [
            "Data Logging",
            "On-board memory (up to 1 year of hourly data); export via USB or SD card",
            "Shared data logging with chlorine channel",
          ],
        ],
      },
    },
  },
  {
    id: 3,
    slug: "auto-switchover-system",
    name: "Auto Switchover System",
    desc: "The External Auto Switchover System by AquaSafe is an advanced, vacuum-operated gas chlorination solution engineered to automatically switch chlorine feed from an empty cylinder to a full one—ensuring uninterrupted, 24/7 disinfection without manual intervention. This high-performance system features two independent vacuum regulators mounted directly on chlorine cylinders, manual flow rate control, and a water-powered ejector with built-in backflow prevention. Designed for reliability, safety, and operational continuity, it transforms traditional chlorination setups into modern, automated systems—ideal for municipal and industrial water treatment applications.",
    prodImg: [switchOver1, switchOver2, switchOver3],
    tabs: {
      Overview: (
        <>
          The External <strong>Auto Switchover System</strong> by AquaSafe is an
          advanced, vacuum-operated gas chlorination solution engineered to
          automatically switch chlorine feed from an empty cylinder to a full
          one—ensuring uninterrupted, 24/7 disinfection without manual
          intervention. This high-performance system features two independent
          vacuum regulators mounted directly on chlorine cylinders, manual flow
          rate control, and a water-powered ejector with built-in backflow
          prevention. Designed for reliability, safety, and operational
          continuity, it transforms traditional chlorination setups into modern,
          automated systems—ideal for municipal and industrial water treatment
          applications.
        </>
      ),

      Features: [
        {
          title: "Automatic Switching",
          desc: "Seamlessly switches from an empty cylinder to a full one without any human input.",
        },
        {
          title: "Dual Independent Regulators",
          desc: "Ensures backup and redundancy, maintaining uninterrupted gas flow.",
        },
        {
          title: "Vacuum-Driven Safety Mechanism",
          desc: "Prevents water backflow and ensures safe, controlled gas flow.",
        },
        {
          title: "IoT Compatible",
          desc: "Can transmit operational status to a central server, enhancing system transparency and fault response.",
        },
        {
          title: "Manual Flow Control",
          desc: "Allows precise regulation of chlorine dosage.",
        },
      ],
      Specifications: {
        header: ["Component", "Specification"],
        content: [
          ["System Type", "External Auto Switchover Chlorination System"],
          ["Operating Principle", "Vacuum-Operated, Automatic Switching"],
          ["Vacuum Regulators", "2 Units – Independent, Integral Latching"],
          ["Flow Meter Panels", "Dual, Remotely Mountable"],
          ["Flow Rate Control", "Manual Adjustment"],
          ["Ejector Unit", "Water-Operated, High-Efficiency"],
          ["Safety Valve", "Spring-Loaded Diaphragm Shut-off System"],
          ["Backflow Prevention", "Integrated Check Valve in Ejector"],
          [
            "Compatibility",
            "Upgradable with Manual Systems Using Proprietary Vacuum Sensor Switch",
          ],
          ["IoT Capability", "Yes – Centralized Server Communication"],
          ["Maintenance", "Minimal – Robust Vacuum-Driven Mechanism"],
        ],
      },
    },
  },
  // {
  //   id: 4,
  //   slug: "chlorinator",
  //   name: "Chlorinator",
  //   desc: "The External Auto Switchover System by AquaSafe is an advanced, vacuum-operated gas chlorination solution engineered to automatically switch chlorine feed from an empty cylinder to a full one—ensuring uninterrupted, 24/7 disinfection without manual intervention. This high-performance system features two independent vacuum regulators mounted directly on chlorine cylinders, manual flow rate control, and a water-powered ejector with built-in backflow prevention. Designed for reliability, safety, and operational continuity, it transforms traditional chlorination setups into modern, automated systems—ideal for municipal and industrial water treatment applications.",
  //   prodImg: [dummy],
  //   tabs: {
  //     Overview: (
  //       <>
  //         Our <strong>Chlorinator</strong> is a fully automated chlorine dosing
  //         system, engineered to deliver optimal chlorine levels for effective
  //         disinfection across various water treatment applications. Whether
  //         you're purifying drinking water or treating industrial effluents, this
  //         system provides precise control, consistent performance, and
  //         long-lasting durability.
  //       </>
  //     ),

  //     Features: [
  //       {
  //         title: "Corrosion-Resistant Build",
  //         desc: "Ideal for harsh chemical environments.",
  //       },
  //       {
  //         title: "Easy Installation",
  //         desc: "Plug-and-play model with compact design.",
  //       },
  //       {
  //         title: "Safety Interlocks",
  //         desc: "Prevent over-chlorination and ensure safe operation.",
  //       },
  //       {
  //         title: "Flow-Proportional Dosing",
  //         desc: "Adjusts chlorine quantity based on flow rate.",
  //       },
  //       {
  //         title: "Environment Friendly",
  //         desc: "Minimizes excess chemical usage and environmental impact.",
  //       },
  //     ],
  //     Specifications: {
  //       header: ["Parameter", "Details"],
  //       content: [
  //         ["Chlorine Type", "Gas"],
  //         [
  //           "Dosing Range",
  //           "0-500 grams/ 0-1000 grams/ 0-2000 grams/ 0-5000 grams per hour",
  //         ],
  //         ["Flow Control", "Manual / Automatic (Optional)"],
  //         [
  //           "Material of Construction",
  //           "Proprietary ABS material which is non-corrosive to chlorine gas",
  //         ],
  //         ["Operation Mode", "Continuous / Timer-based"],
  //         ["Inlet/Outlet Size", "½” to 2” (Customizable)"],
  //         ["Mounting Type", "Wall / Cylinder Mount"],
  //       ],
  //     },
  //     Downloads: "",
  //   },
  // },
  {
    id: 5,
    slug: "chlorine-gas",
    name: "Chlorine Gas",
    desc: "Chlorine gas (Cl₂) is a greenish-yellow, highly reactive, and toxic gas with a pungent odor, widely used in industrial and municipal applications. It is a powerful oxidizing and disinfecting agent, making it essential for water purification, bleaching, and chemical manufacturing processes. Our industrial-grade chlorine gas is supplied in high-pressure cylinders and adheres to strict quality and safety standards to ensure safe and effective use.",
    prodImg: [chlorinGas1],
    tabs: {
      Overview: (
        <>
          <strong>Chlorine gas (Cl₂)</strong> is a greenish-yellow, highly
          reactive, and toxic gas with a pungent odor, widely used in industrial
          and municipal applications. It is a powerful oxidizing and
          disinfecting agent, making it essential for water purification,
          bleaching, and chemical manufacturing processes. Our industrial-grade
          chlorine gas is supplied in high-pressure cylinders and adheres to
          strict quality and safety standards to ensure safe and effective use.
        </>
      ),

      Features: [
        {
          title: "High Purity",
          desc: "Available in >99.5% pure form.",
        },
        {
          title: "Strong Disinfectant",
          desc: "Effective against bacteria, viruses, and organic impurities.",
        },
        {
          title: "High Reactivity",
          desc: "Ideal for chemical synthesis and industrial processing.",
        },
        {
          title: "Sealed Cylinders",
          desc: "Supplied in leak-tested, corrosion-resistant containers.",
        },
        {
          title: "Complies with Standards",
          desc: "Meets BIS/ISO specifications.",
        },
      ],
      Specifications: {
        header: ["Parameter", "Details"],
        content: [
          ["Chemical Formula", "Cl2"],
          ["Appearance", "Greenish-yellow gas"],
          ["Purity", "≥99.5%"],
          ["Odor", "Pungent, suffocating"],
          ["Molecular Weight", "70.9 g/mol"],
          ["Cylinder Size Options", "100L, 900L"],
          ["Cylinder Pressure", "~7 kg/cm² at 20°C"],
          ["UN Number", "UN 1017"],
          ["CAS Number", "7782-50-5"],
          ["Storage Temperature", "Cool, ventilated areas"],
          ["Handling Precautions", "PPE Recommended; Avoid direct inhalation"],
        ],
      },
    },
  },
  {
    id: 6,
    slug: "leak-detector",
    name: "Leak Detector",
    desc: "Ensure safety and early warning against toxic gas exposure with our Chlorine Gas Leak Detector. Engineered for real-time monitoring of chlorine gas levels in industrial environments, water treatment plants, chemical storage areas, and more, this detector is a reliable safety solution. It provides accurate, fast detection with an alarm system that activates upon sensing chlorine gas concentration above pre-set thresholds, helping to prevent potential hazards.",
    prodImg: [leakDetector],
    tabs: {
      Overview: (
        <>
          Ensure safety and early warning against toxic gas exposure with our{" "}
          <strong>Chlorine Gas Leak Detector</strong>. Engineered for real-time
          monitoring of chlorine gas levels in industrial environments, water
          treatment plants, chemical storage areas, and more, this detector is a
          reliable safety solution. It provides accurate, fast detection with an
          alarm system that activates upon sensing chlorine gas concentration
          above pre-set thresholds, helping to prevent potential hazards.
        </>
      ),

      Features: [
        {
          title: "Real-Time Detection",
          desc: "Immediate sensing and alerting of chlorine gas leaks.",
        },
        {
          title: "High Sensitivity Sensor",
          desc: "Advanced electrochemical sensor for precise readings.",
        },
        {
          title: "Visual & Audible Alarms",
          desc: "Built-in buzzer and flashing LED indicators for instant alert.",
        },
        {
          title: "Digital Display",
          desc: "Clear LCD showing real-time gas concentration.",
        },
        {
          title: "Wall or Portable Mounting",
          desc: "Flexible installation options.",
        },
        {
          title: "Relay Output",
          desc: "For controlling external devices (e.g., exhaust fan or alarm system).",
        },
        {
          title: "Long-Life Sensor",
          desc: "Durable sensor with consistent performance.",
        },
        {
          title: "Self-Diagnostics",
          desc: "Automatic fault detection and maintenance alerts.",
        },
      ],
      Specifications: {
        header: ["Parameter", "Details"],
        content: [
          ["Gas Detected", "Chlorine (Cl₂)"],
          ["Detection Principle", "Electrochemical"],
          ["Measuring Range", "0 – 10 ppm"],
          ["Resolution", "0.1 ppm"],
          ["Accuracy", "±5% or better"],
          ["Alarm Set Points", "Adjustable low and high-level alarms"],
          ["Response Time (T90)", "≤ 30 seconds"],
          ["Display", "LCD with real-time gas concentration"],
          ["Power Supply", "24V DC / 230V AC (as per model)"],
          ["Operating Temperature", "-10°C to +55°C"],
          ["Humidity", "0–95% RH (non-condensing)"],
          ["Ingress Protection", "IP65 or better"],
          ["Mounting", "Wall-mount / Portable"],
          ["Certifications", "CE, ISO 9001, ROHS"],
        ],
      },
    },
  },
  {
    id: 7,
    slug: "shutoff-valve",
    name: "Shutoff Valve",
    desc: "Shutoff Valve Ensure safety, prevent hazardous leaks, and eliminate costly production interruptions with our Automatic Emergency Shut Off System. Specially engineered for chlorine gas cylinders (both 100-kg and 1-ton sizes), this electric valve closure system detects gas leaks or shutdown events and automatically closes the cylinder valve in seconds—protecting personnel, property, and the environment.",
    prodImg: [shutoff3, shutoff1, shutoff2, shutoff4, shutoff5],
    tabs: {
      Overview: (
        <>
          Ensure safety, prevent hazardous leaks, and eliminate costly
          production interruptions with our{" "}
          <strong>Automatic Emergency Shut Off System</strong>. Specially
          engineered for chlorine gas cylinders (both 100-kg and 1-ton sizes),
          this electric valve closure system detects gas leaks or shutdown
          events and automatically closes the cylinder valve in
          seconds—protecting personnel, property, and the environment.
        </>
      ),

      Features: [
        {
          title: "Electric-Powered Operation",
          desc: "No compressed air or nitrogen needed.",
        },
        {
          title: "Dual Activation",
          desc: "Works automatically via leak alarms or manually through the emergency button.",
        },
        {
          title: "Lightweight & Safe",
          desc: "Compact 15-lb design reduces handling risk and structural stress.",
        },
        {
          title: "Tool-Free Mounting",
          desc: "Saves time and effort during installation or maintenance.",
        },
        {
          title: "Leak Prevention First",
          desc: "Ensures fast response in critical situations.",
        },
        {
          title: "Reversible Mechanism",
          desc: "Valves can be re-opened easily for non-leak scenarios.",
        },
      ],
      Specifications: {
        header: ["Feature", "Description"],
        content: [
          ["Compatibility", "100-kg cylinders and 1-ton containers"],
          [
            "Power Supply",
            "Standard 12/24-volt DC (battery-compatible for remote use)",
          ],
          [
            "Activation Method",
            "Automatic via alarm input or manual emergency stop button",
          ],
          ["Valve Closure Torque", "35 lb-ft"],
          ["Valve Closure Time", "Less than 15 seconds"],
          [
            "Mounting",
            "Quick attach/detach mounting on valve stem (no tools required)",
          ],
          [
            "Total System Weight",
            "Max 15 lbs (lightweight and low cantilever stress)",
          ],
          [
            "Leak Detection Compatibility",
            "Compatible with chlorine gas leak detectors",
          ],
          [
            "Reopen Capability",
            "Manual push-button for re-opening non-leaking valves",
          ],
          [
            "Installation Position",
            "Mounts on valve body (prevents stress on yoke and gasket)",
          ],
        ],
      },
      // Downloads: "",
    },
  },
];
