Assessment 1: Research Plan
Introduction
In this assessment, you are invited to prepare a Research Project Plan. It is expected that as a result of your discussions with your supervisor and following a preliminary review of relevant literature, you would have identified an area of specific interest that you would like to explore in more depth. This assessment is designed to help you clarify the specific things you would like to achieve in this project, including the research required and any design work that is required.
Description
This should be a document written in the form of a tender or grant proposal, which makes the case for the proposed project based on an initial preliminary investigation. 
Required Length for Assessment Components
	A written proposal (minimum word count: 1,000 words)
	An outline of the semester 1 plan drafted according to semester weeks (a Gantt chart is recommended with a brief description of each week’s tasks)
	An outline of group task allocation (drafted according to key deliverables). This part is not required for single-student teams.
Submission Procedure 
	Students are required to produce and submit an electronic version to Canvas.
	For a group submission, ONLY one submission by any group member is needed. 
Notice
The penalty for late submission is a 10% deduction per day following the submission deadline. A zero score will be awarded after 5 days from the submission date.
 
Table of Contents
1	Introduction	4
1.1	Project Background	4
1.2	Research Motivation	4
1.3	Project Objectives	5
2	Problem Statement	6
2.1	Detailed Problem Description	6
2.2	Impact of the Problem	7
3	Literature Review	8
3.1	Relevant Research Areas	8
3.2	Critical Analysis	9
3.3	Gap Identification	10
4	Research Methodology	11
4.1	Approach	11
4.2	Technical Details	11
4.2.1	Hardware System Integration	11
4.2.2	Software Pipeline and Algorithmic Logic	12
4.3	Data Collection and Analysis	14
4.3.1	Spatial Mapping Accuracy [RQ1]	14
4.3.2	Thermal and Computational Stress Analysis [RQ2]	14
4.3.3	Communication Latency Analysis [RQ3]	14
5	Implementation Plan	15
5.1	Project Phases	15
5.2	Timeline	16
5.3	Resource Allocation	17
5.3.1	Personnel and Task Allocation	17
5.3.2	Mechanical and Structural Resources	18
5.3.3	Embedded Electronics and Sensing Suite	19
5.3.4	Software Framework & Middleware	19
6	Evaluation	20
6.1	Performance Metrics	20
6.2	Validation Methods	20
7	Timeline	21
7.1	Project Phases	21
7.2	Critical Milestones	21
8	Budget	22
8.1	Cost Breakdown	22
9	Ethical Considerations	23
9.1	Data Privacy	23
9.2	Safety Measures	23
10	Conclusion and References	24
10.1	Summary of Key Points	24
10.2	Potential Impact	24
10.3	References	25

 
Introduction
Project Background
Briefly explain the context and significance of the research area within electrical engineering.
In the wake of natural disasters or structural failures, the “Golden Hour” remains the most critical window for saving lives. However, these environments are often too unstable for immediate human entry. Within the field of Electrical and Robotics Engineering, Unmanned Ground Vehicles (UGVs) have become essential for remote reconnaissance [1]. Urban disaster zones characterized by structural instability, dense debris, and the total absence of GPS demand robotic solutions capable of autonomous exploration and high-fidelity mapping [2].  While high end platforms like Boston Dynamics Spot offer immense mobility, they remain cost prohibitive for many local emergency services. Recent breakthrough in edge computing and low power micro processing have made it possible to deploy sophisticated Simultaneous Localization and Mapping (SLAM) algorithms on accessible hardware, such as the Raspberry Pi [3]. This project investigates the feasibility of a cost effective, high intelligence rover designed to navigate these high-risk environments.

Research Motivation
Clearly state the problem or gap in current technology that your project aims to address.
The primary motivation for this project arises from a significant functional gap in current entry level inspection rovers. Most available low-cost systems function merely as mobile cameras, offering no analytical data regarding the structural safety of a building. This lack of “structural awareness” places human rescuers at risk of secondary collapses. There is a critical need for a system that fuses Structural Health Monitoring (SHM) with victim localization. By integrating 360-degree LiDAR for spatial mapping and monocular camera for anomaly detection, this project aims to provide a “Structural Triage” assessment [4]. This allows for the identification of critical cracks and human postures [5], creating a comprehensive “Digital Twin” that informs rescuers of environmental risks before they physically enter a site.

Project Objectives
Define specific, measurable, achievable, relevant, and time-bound goals for the project.
The overarching goal is to engineer a robust, autonomous mobile platform for reliable disaster site reconnaissance. The specific objectives are:
	To optimize a Raspberry Pi based chassis for terrain adaptability, focusing on mechanical vibration reduction to ensure sensor data integrity.
	To implement a LiDAR based SLAM framework to generate real time “Safe Path Maps” in GPS denied zones [6].
	To deploy Edge AI vision models for the simultaneous detection of structural cracks and human life signs using the Pi Camera v1.
	To deploy a Digital Twin mobile application that facilitates remote monitoring, live telemetry visualization, and autonomous waypoint-based navigation.
	To validate system performance through empirical testing, measuring detection accuracy, mapping precision, and communication latency.
 
Problem Statement
Detailed Problem Description
Elaborate on the technical challenges or limitations associated with the chosen research area.
Despite the proliferation of affordable robotic kits, current search-and-rescue (SAR) operations using low-cost Unmanned Ground Vehicles (UGVs) face three critical technical limitations:
	Cognitive Overload and Communication Latency
Most entry level rovers rely on continuous 1080p video streaming for manual navigation. In disaster environments, concrete shielding and electromagnetic interference often lead to high latency or total signal loss, rendering remote controlled “first person view” FPV navigation impossible [2].

	Lack of Structural Intelligence
Standard inspection rovers function as “passive observers.” They can transmit visual data of a victim, but they lack the computational capability to analyse the structural integrity of the surrounding environment. Without automated Crack Detection or Deformation Monitoring, rescuers may enter a “confirmed victim location” only to be caught in a secondary structural collapse [4].

	GPS-Denied Localisation Failures
Conventional navigation systems rely on Global Navigation Satellite Systems (GNSS), which are non-functional inside collapsed buildings or reinforced concrete basements. Without a robust LiDAR-based SLAM (Simultaneous Localization and Mapping (framework), rovers quickly become “lost”, failing to provide an accurate spatial map for human follow up teams [3]

Impact of the Problem
Explain the potential benefits of solving this problem in terms of efficiency, sustainability, or societal impact.
The inability to address these challenges has a direct impact on the safety and efficiency of emergency responses:
	Safety Risks: Entering a compromised structure without a “Structural Triage” assessment increases the probability of rescuer casualties.
	Operational Inefficiency: Without an autonomous “Safe Path Map”, rescue teams waste the “Golden Hour” navigating through impassable debris or retracing the rover’s steps due to poor spatial logging.
	Societal and Economic Cost: The high cost of industrial robots (e.g., Boston Dynamics) creates a disparity where smaller, local rescue units are left with inadequate tools, directly affecting survival rates in localized urban disasters.
 
Literature Review
Relevant Research Areas
Identify key research areas related to your project and discuss the most recent advancements.
The successful realization of an autonomous recue system depends on the integration of three complex engineering pillars: Embedded Spatial Intelligence, Edge Computed Structural Health Monitoring (SHM), and Low Bandwidth Digital Twin Interactivity.
	Pillar 1: Embedded SLAM and Odometry Fusion
Recent advancements have focused on optimizing Simultaneous Localization and Mapping (SLAM) for resource constrained architectures. [3] demonstrated that 3D LiDAR based SLAM can be successfully deployed on a Raspberry Pi 4, achieving sub centimetre mapping precision in static indoor environments. Furthermore, [6] established that low cost LiDAR integration provides a stable foundation for autonomous obstacle avoidance. To mitigate the “drift” common in 2D systems, [7] investigated the fusion of Inertial Measurement unit (IMU) data with LiDAR, which provides the necessary orientation feedback for mapping non-linear environments.
	Pillar 2: Edge AI for Disaster Site Diagnostics
The transition of Convolutional Neural Networks (CNNs) from cloud servers to “Edge devices has enabled real time anomaly detection. Research in [4] validated that structural crack detection can be performed on Raspberry pi hardware using quantized, lightweight models. Simultaneously, [5] achieved high accuracy human detection in simulated disaster ruins. To address low visibility scenarios, [8] explored multi-spectral fusion (Thermal/RGB) on edge devices, which is critical for identifying victims obscured by smoke or dust.
	Pillar 3: Digital Twin and Telemetry Protocols
Communication resilience remains a primary hurdle in disaster robotics. As noted in [2], high bandwidth video streaming is the first system to fail in reinforced concrete structures due to signal attenuation. Consequently, [9] proposed “Digital Twin” frameworks that transmit sparse geometric data instead of heavy video packets. While [10] reviewed current disaster mobile apps, identifying a lack of 3D spatial interactivity, [11] proposed “Frontier Based Exploration” as an efficient logic for small scale robots to autonomously map unknown sectors.

Critical Analysis
Analyze the strengths and limitations of previous research findings, highlighting areas where your project can contribute new knowledge.
Despite the individual successes in the studies, a critical analysis reveals three fundamental engineering gaps that this project aims to bridge:
	Terrain Adaptability vs 2D Constraints
A significant limitation in [3] and [6] is the assumption of a static, flat 2D plane. In real world disaster zones, the rover’s pitch and roll change constantly as it traverses debris. Existing low-cost SLAM frameworks fail to account for this sensor tilt distortion, leading to “smeared” or inaccurate maps. This research contributes by implementing a tilt compensation algorithm fused with the SLAM pipeline.

	Computational Bottlenecks in Multi-Tasking
Contemporary research typically treats victim localization [12] and structural analysis [4] as separate, siloed processes. Running two independent AI models on a Raspberry Pi triggers thermal throttling and catastrophic drops in frame rate (FPS). This project proposes an Integrated Triage CNN architecture, allowing a single neural network to perform dual classification tasks, thereby optimizing CPU/GPU overload.

	Information Density vs Bandwidth
Current mobile interface reviewed in [10] are largely passive. They do not allow the rescuer to interact with the 3D data. This research addresses this by developing an AR compatible mobile interface that reconstructs the rover’s pitch cloud locally on the smartphone, bypassing the need for high bandwidth video streams.

Gap Identification
Clearly state the research gap that your project aims to address and research questions.
There is currently a “Multimodal Triage Gap” a lack of a low-cost platform that correlates real time structural health with victim locations to generate an actionable “Safe Path Map”.
This project seeks to address the following Research Questions (RQs):
	RQ1: To what extend can IMU fusion stabilize 2D LiDAR SLAM mapping when the sensor is subjected to the high vibration and tilt conditions of disaster rubble?
	RQ2: Can a singular, lightweight AI pipeline achieves a “Triage Accuracy” of >85% for both structural and human detection without exceeding the 80°C thermal limit of the Raspberry Pi?
	RQ3: What is the optimal data compression ratio for streaming a 3D Digital Twin environment to a mobile device over a 2.4GHz link under heavy interference? 
Research Methodology
Approach
Describe the overall strategy you will use to conduct your research (e.g., experimental, simulation, theoretical analysis).
This project adopts a Multi-Stage Experimental and Empirical Strategy. The research is structured around a Cyber Physical System (CPS) framework, where the physical movements of the rover are mirrored in a remote digital environment. As illustrated in Figure 1 (System Architecture), the strategy utilizes “Edge Intelligence” on the rover to ensure high priority tasks continue even during signal loss [3].
	Simulation & Tuning: Initial validation of the SLAM parameters and Kalman Filter tuning will be conducted in a Gazebo/ROS2 simulation environment to prevent hardware damage during edge case testing.
	Hardware in the Loop (HIL) Integration: Physical integration of the 360° LiDAR and Camera sensors. This stage focuses on resolving I2C/CSI bus latency and ensuring the Raspberry Pi maintains real time performance. [4]
	Controlled Field Testing: The rover will be deployed in a mock disaster site to evaluate the accuracy of the generated “Safe Path Maps” against physical ground truth.

Figure 1: System Architecture

Technical Details
Explain the specific techniques, tools, and equipment you will use (e.g., hardware components, software platforms, design methodologies).
Hardware System Integration
The hardware stack is designed to optimize the power to compute ratio of the Raspberry Pi. [3]
	Central Processing Unit: Raspberry Pi 5 (8GB). High RAM is critical for maintaining large Occupancy Grids without swapping to the SD card.
	LiDAR IMU Fusion: LiDAR paired with an MPU6050 IMU. This allows the system to implement Tilt Compensation [7], ensuring that when the rover climbs debris, the map remains a consistent 2D horizontal slice rather than a distorted projection.
	Vision System: A Pi Camera v1 connected via the CSI interface to ensure high priority memory access for the AI inference engine [5].

Software Pipeline and Algorithmic Logic
The data flow, as depicted in Figure 2 (Software Pipeline), follows a parallel processing logic to minimize bottlenecks.
	SLAM Logic: The project utilizes Google Cartographer. Unlike simpler algorithms Cartographer performs Global Loop Closure, which detects if the rover has returned to a previously mapped area and correct “drift” error accordingly.
	Edge AI Inference: A Unified Triage-CNN (based on a quantized YOLOv8-tiny architecture) identifies structural cracks [4] and human postures [5] simultaneously. By using INT8 Quantization, the model leverages the Pi’s vector instructions, aiming for a consistent 12-15 frames per second (FPS).
	Communication: A WebSocket protocol pushes JSON encoded telemetry to the Monitoring Node, enabling low bandwidth Digital Twin reconstruction.

 
Figure 1: Software Pipeline
 
Figure 2: High level system overview of Cartographer

Data Collection and Analysis
Outline the process for collecting and analyzing data (e.g., experimental setup, data analysis methods).
Spatial Mapping Accuracy [RQ1]
To validate the Lidar IMU Fusion [7] , the rover will map a 50m^2 area containing obstacles of varying heights. We will calculate the Root Mean Square Error (RMSE) between the SLAM map and laser measured ground truth:
RMSE=\sqrt{\frac{1}{n}\sum_{i=1}^{n}{(d_{actual}-d_{estimated})}^2}
A success threshold is defined as RMSE < 0.12m.

Thermal and Computational Stress Analysis [RQ2]
The rover will run the Unified Triage CNN for 30 minutes to monitor thermal stability [3]. CPU temperature {(T}_{cpu}) and Inference Latency will be logged to verify that T_{cpu} remains below 80°C to prevent Thermal Throttling.

Communication Latency Analysis [RQ3]
We will benchmark the Packet Loss Rate (PLR) under simulated Wi-Fi interference to determine the minimum bandwidth required for a “field-ready” Digital Twin update.

 
Implementation Plan
This chapter outlines the structured timeline, milestones, and resource management required to transition the inherited legacy platform into an enhanced, mission ready prototype. The project follows a strategic front loading software strategy to ensure project success across two semesters.

Project Phases
Break down your project into distinct stages with clear deliverables (e.g., design, prototyping, testing, evaluation).
The project is divided into four distinct phases. To mitigate risks for the final product, advanced software development (AI and App UI) is prioritized in Semester 1 alongside major mechanical overhauls.

FYP Phase A (Semester 1): Integration & Development
	Mechanical Hardening & Stability
Replacing the legacy 3D printed covers with a robust 1.5mm sheet metal enclosure. This includes a 10cm chassis height extension to accommodate internal components and the fabrication of a custom welded support bracket for a new third wheel (front caster) to achieve stable three-point contact.
	Firmware Refactoring & ROS2 Middleware
Auditing the legacy power system and motor controller. The low-level firmware will be refactored for better user-friendliness and integrated into the ROS2 Humble ecosystem via a serial communication bridge.
	Front Loaded Intelligence & UI
To prevent a bottleneck in Semester 2, the Pi Camera AI pipeline (for crack/victim detection) and the Smartphone App UI will be developed and tested in Phase A.

FYP Phase B (Semester 2): Intelligence & Optimization
	Spatial Navigation & SLAM
Deployment of the RPLiDAR A1 and MPU6050 IMU. This phase focuses on sensor fusion (Extended Kalman Filter) and optimizing the SLAM occupancy grid for complex disaster environments.

Timeline 
Provide a detailed project schedule with key milestones and deadlines.
WILL REPLACE WITH PROJECT TIMELINE DIAGRAM
Semester 1: Foundation & Structural Engineering
Week	Task	Key Deliverables & Milestones
1-3	Legacy Audit	Testing high-capacity battery output and legacy PWM motor logic.
4-5	CAD & UI Design	Design of 10cm height extension, sheet metal enclosure, 3rd wheel support and Mobile App wireframes.
6-7	Mechanical Fabrication	Removal of 3D printed parts; welding wheel support and sheet metal bending. 
8-9	Vision & Ergonomic	Fabrication of the “belly height” camera mount and internal component layout; deploying AI on Pi.
10-11	ROS2 & App Bridge	Establishing WebSocket link; streaming live AI tags to the App UI.
12	S1 Milestone	Demonstration: Enhanced mechanical platform under remote ROS2 control.

Semester 2: Autonomous Intelligence & Validation
Week	Task	Key Deliverables & Milestones
1-3	LiDAR Integration	Mounting LiDAR; configuring laser scan nodes in ROS2.
4-7	Sensor Fusion SLAM	Implementing IMU-fusion to prevent map drift during rubble navigation.
8-10	Digital Twin Sync	Mapping real time SLAM coordinates to the App’s 3D interface.
11-12	Field Testing	Final RMSE accuracy analysis and thermal stability benchmarking.

Resource Allocation
Describe the required resources (hardware, software, personnel) and how they will be managed.

Personnel and Task Allocation
The project responsibilities are allocated according to core Mechatronics competencies, ensuring that every subsystem is developed in parallel:
Name	Task
Lio
(Mechanical & Structural)		Industrial Fabrication: Leading the transition from legacy 3D printed components to 1.5mm sheet metal enclosure.
	Structural Stability: Responsible for the welding and assembly of the custom 3rd wheel support bracket to handle the heavy legacy battery packs.
	Ergonomic Engineering: Designing the 10cm chassis extension

Jibin
(Embedded Systems & Navigation Logic)		 Control Theory & Firmware: Responsible for the deep level refactoring of the legacy controller code, translating raw motor PWM signals into user-friendly ROS2 velocity commands.
	Spatial Intelligence (SLAM): Heading the research and implementation of LiDAR-based mapping and IMU sensor fusion (Sem2) to solve navigation in debris-heavy environments.
	Power Distribution: Managing the integration of the legacy high power supply with new DC-DC Buck Converters to ensure electrical isolation for the logic units.

Chloe
(Software Systems, Middleware & UI)		ROS2 System Architect: Responsible for deploying ROS2 Humble on the Raspberry Pi 5 and managing the node-to-node communication framework.
	Vision & Edge-AI: Developing the Pi Camera pipeline using TensorFlow Lite to identify structural anomalies and human postures.
	Full-Stack Interface: Designing and programming the Smartphone Monitoring App, including the WebSocket bridge for real time telemetry and AI alert visualization.


Phase	lio
(Mechanical)	Jibin
(Control/Math)	Chloe
(Software/App)
S1: Design	CAD for 10cm extension	Firmware Logic Audit	App UI Wireframes
S1: Build	Welding 3rd wheel support	Refactoring motor code	ROS2 Setup & AI Core
S1: Integration	Sheet metal fabrication	Power bus stabilization	WebSocket Data Link
S2: Advanced	Obstacle course setup	LiDAR SLAM implementation	Digital Twin Visualization
S2: Final	Vibration stress testing	RMSE Accuracy analysis	System wide latency check

Mechanical and Structural Resources
To transform the inherited chassis into a resilient, high clearance search and rescue platform, the following resources are allocated:
	Chassis (Enclosure): 1.5mm Gauge Aluminium Sheet. Aluminium is chosen for its strength to weight ratio and ability to act as a heat sink for the internal high-power electronics.
	Height Extension: Materials to facilitate a 10cm vertical extension of the hull. This provides necessary clearance for the upgraded Pi 5 cooling solution and internal component organization.
	Front Stability Assembly: A heavy duty 360° Industrial Caster Wheel (3rd Wheel) mounted on a 3mm Mild Steel Support Bracket. This bracket will be permanently welded to the front of the main chassis to support the significant static weight (approx. 25-30kg) of the dual 12V lithium battery packs.
	Ergonomic Mast: A custom vertical camera holder designed to elevate the Pi Camera to belly height (~50cm). this ensures the AI vision system has an optimal perspective for identifying structural cracks and victims.
	Prototyping Tools: Access to Swinburne Makerspace for MIG/TIG welding, sheet metal brake press operations, and laser cutting for sensor mounting plates.

Embedded Electronics and Sensing Suite
The electronics architecture follows a tiered approach to isolate high current motor surges from sensitive logic processing:
	Edge Computation: Raspberry Pi 5 (8GB RAM). 
Software Framework & Middleware 

Evaluation
Performance Metrics
Define the key performance indicators that will be used to assess the success of your project.

Validation Methods
Explain how you will validate your findings and ensure the reliability of your results.
 
Timeline
Project Phases
List each project phase with estimated durations.

Critical Milestones
Highlight key deadlines for deliverables.
 
Budget
Cost Breakdown
Itemize the expected costs associated with hardware, software, materials, and other project expenses.
  
Ethical Considerations
Data Privacy
Discuss how you will handle sensitive data and ensure compliance with privacy regulations.

Safety Measures
Outline the safety precautions that will be taken during the research process.
 
 Conclusion and References
Summary of Key Points
Briefly recap the research problem, proposed methodology, and expected outcomes.

Potential Impact
Discuss the potential implications and applications of your research findings. Remember to tailor this research plan to your specific project topic and consult with your supervisor to ensure your plan aligns with the requirements of your university and field of study.
 
References
[1]	F. Niroui, K. Zhang, Z. Kashino, and G. Nejat, "Deep Reinforcement Learning Robot for Search and Rescue Applications: Exploration in Unknown Cluttered Environments," IEEE Robotics and Automation Letters, vol. 4, no. 2, pp. 610-617, 2019, doi: 10.1109/LRA.2019.2891991.
[2]	C. Saengsint et al., Autonomous Rescue Hexapod Robot with AI Human Detection and Tracking. 2023, pp. 1-6.
[3]	M. Liao, D. Wang, and H. Yang, Deploy Indoor 2D Laser SLAM on a Raspberry Pi-Based Mobile Robot. 2019, pp. 7-10.
[4]	G. G and R. D. P, "Innovative Structural Health Monitoring Systems Through Cloud Computing Within IoT Framework," in 2025 International Conference on Computing and Communications (COMPUTINGCON), 1-3 Sept. 2025 2025, pp. 1-6, doi: 10.1109/COMPUTINGCON64838.2025.11377434. 
[5]	M. Akhtar, M. Singh, S. Suneel, A. Sutar, A. Nayaki, and N. Khan, Internet of Things Assisted Human Detection and Rescue Robot: A Game Changer in the Disaster Environment. 2024, pp. 1722-1728.
[6]	J. A. S. Gathsara and S. Sooriyaarachchi, Low-cost implementation of an autonomous navigation robot with LiDAR for educational robotics using raspberry Pi. 2024, pp. 39-40.
[7]	Z. Fan, L. Zhang, X. Wang, Y. Shen, and F. Deng, "LiDAR, IMU, and camera fusion for simultaneous localization and mapping: a systematic review," Artificial Intelligence Review, vol. 58, no. 6, p. 174, 2025/03/19 2025, doi: 10.1007/s10462-025-11187-w.
[8]	T. F. Zelin Meng, "RGB-Thermal Infrared Fusion for Robust Depth Estimation in Complex Environments," 2025, doi: 10.48550/arxiv.2503.04821.
[9]	Y. Li and Y. Zhang, "Digital twin for Industrial Internet," (in eng), Fundam Res, vol. 4, no. 1, pp. 21-24, Jan 2024, doi: 10.1016/j.fmre.2023.01.005.
[10]	D. N. Aisyah et al., "Mobile-Enabled Technologies in Disaster Management: A Systematic Literature Review," (in eng), Disaster Med Public Health Prep, vol. 20, p. e15, Jan 12 2026, doi: 10.1017/dmp.2025.10252.
[11]	D. L. d. S. Lubanco, M. Pichler-Scheder, and T. Schlechter, "A Novel Frontier-Based Exploration Algorithm for Mobile Robots," in 2020 6th International Conference on Mechatronics and Robotics Engineering (ICMRE), 12-15 Feb. 2020 2020, pp. 1-5, doi: 10.1109/ICMRE49073.2020.9064866. 
[12]	S. Vaideeshwaran, A. Jaganath, A. Subramanian, G. Seeja, and V. B. Hency, "IoT-based human detection for fast earthquake response and rescue," Journal of Ambient Intelligence and Humanized Computing, vol. 16, no. 1, pp. 207-224, 2025/01/01 2025, doi: 10.1007/s12652-024-04895-8.

