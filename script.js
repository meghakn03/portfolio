const roleContent={
  ai:{label:'AI ENGINEER',heading:'Make intelligent systems observable.',description:'TraceScope replays agent runs and flags loops, tool failures and latency; LoopLab tests one proposed model change at a time behind a promotion gate. QubitGuard visualizes quantum error correction experiments and decoder comparisons. FrameSight detects and tracks objects in videos and webcam streams. BioForgeLab compares protein-solubility regression experiments. ClauseGate verifies contract citations and asks for approval before creating a reminder. At HyperionWave, I designed MCP decision logic and built a dashboard to surface tool-call patterns and anomalies.',tags:['TraceScope','LoopLab','QubitGuard','Experiment observability'],projects:['ledger','folio','looplab','tracescope','qubitguard','framesight','bioforgelab']},
  data:{label:'DATA ENGINEER',heading:'Make information useful and traceable.',description:'FilingFlow orchestrates SEC data ingestion into a Parquet and DuckDB lake, with PostgreSQL serving tables. Folio grounds answers in filings; LedgerLens applies deterministic rules to synthetic transactions. FrameSight turns video detections into category statistics and CSV exports. SentinelBridge normalizes security events and checkpoints delivery to Splunk. At Shink AI Tech, I built MongoDB and DynamoDB synchronization.',tags:['FilingFlow','Apache Airflow','Parquet','DuckDB'],projects:['folio','ledger','tracescope','filingflow','framesight','bioforgelab','benchtrace']},
  platform:{label:'PLATFORM ENGINEER',heading:'Build the path from code to confidence.',description:'DeployPilot reconciles Kubernetes deployment requests; FilingFlow schedules, retries and monitors a multi-stage data pipeline. AeroControl streams live telemetry through a resilient gRPC service. GPUFleetLab explores GPU fleet operations. At Shink AI Tech, I containerized microservices and implemented CI/CD pipelines.',tags:['DeployPilot','AeroControl','GPUFleetLab','Kubernetes'],projects:['ledger','tracescope','deploypilot','filingflow','aerocontrol','gpufleetlab']},
  software:{label:'SOFTWARE ENGINEER',heading:'Ship the whole experience.',description:'I build user interfaces, APIs and the systems behind them. StockFlow pairs a Blazor workspace with SQL Server inventory transactions, and AssetOps brings maintenance records and work orders into one interface. At Hedgwork, I was the sole engineer on a skill intelligence platform, delivering end-to-end features across frontend, backend, AI assistants, NLP chatbots and REST APIs.',tags:['Twenty-two projects','Embedded telemetry','Flutter','Rust'],projects:['ledger','folio','looplab','tracescope','deploypilot','filingflow','aerocontrol','gpufleetlab','qubitguard','framesight','bioforgelab','benchtrace']}
};
const cases={
 agenttrace:{
  kicker:"CASE STUDY 17 / AGENT OBSERVABILITY",
  title:"Agent Trace Dashboard",
  summary:"An observability dashboard for inspecting agent decisions, tool failures and retries through a timeline, dependency graph and step-by-step replay.",
  build:"React and React Flow display event dependencies and replay state. FastAPI and Pydantic validate trace records, with SQLAlchemy and asyncpg connecting to PostgreSQL.",
  points:["Follow a synthetic tool timeout through to its retry and compare state before and after recovery.", "Compare consecutive model requests for changes to messages and tool definitions.", "Inspect session analytics and compare prompt variants using repeatable benchmarks."],
  stack:["React", "TypeScript", "React Flow", "FastAPI", "PostgreSQL", "SQLAlchemy"],
 },
 edgeopsai:{
  kicker:"CASE STUDY 18 / PREDICTIVE MAINTENANCE",
  title:"EdgeOps AI",
  summary:"A simulated industrial fleet dashboard that combines machine telemetry, threshold incidents and model scores to help operators prioritise inspections.",
  build:"A C++ simulator sends readings to Spring Boot. ASP.NET Core evaluates threshold rules, FastAPI serves model scores, and Angular displays incidents and sensor history.",
  points:["Inspect alerts and recent readings across 100 simulated machines.", "Use Prometheus and Grafana to track telemetry volume, prediction latency and API errors.", "Register model versions in MLflow and use Evidently to check for input drift."],
  stack:["C++", "Spring Boot", "ASP.NET Core", "Angular", "FastAPI", "MLflow", "Evidently", "Prometheus"],
 },
 labflow:{
  kicker:"CASE STUDY 19 / LAB WORKFLOW SIMULATION",
  title:"LabFlow",
  summary:"A laboratory workflow simulator for configuring virtual equipment steps, following synthetic runs and reviewing their results and audit history.",
  build:"Django REST Framework validates saved workflow revisions. Celery and Redis schedule work, PostgreSQL stores run state, and React and Material UI power the editor and monitor.",
  points:["Launch a saved workflow and trace results back to the exact revision and step settings.", "Simulate equipment faults and inspect retry delays and exhaustion in the audit history.", "Persist due times so a restarted worker can resume overdue transitions."],
  stack:["Python", "Django", "Django REST Framework", "Celery", "Redis", "PostgreSQL", "React", "Material UI"],
  url:"https://github.com/meghakn03/LabFlow",
 },
 matterloopai:{
  kicker:"CASE STUDY 20 / MATERIALS EXPERIMENTATION",
  title:"MatterLoop AI",
  summary:"A materials experimentation workspace that proposes conditions, records human approval and compares model forecasts against simulated signals or imported camera measurements.",
  build:"React and TypeScript show live experiment progress. FastAPI streams signals, SQLite preserves decisions, and scikit-learn, OpenCV and Qiskit support modelling, camera analysis and simulation.",
  points:["Approve an experiment and replay its recorded signal alongside the original proposal.", "Explore a material map built from signal features using PCA and K-means.", "Compare classical Gaussian processes with a simulated quantum kernel using the same observations."],
  stack:["Python", "FastAPI", "React", "scikit-learn", "OpenCV", "Qiskit", "SQLite", "WebSockets"],
  url:"https://github.com/meghakn03/MatterLoopAI",
 },
 playerpulse:{
  kicker:"CASE STUDY 21 / SPORTS ANALYTICS",
  title:"PlayerPulse",
  summary:"A football development dashboard that compares player trajectories, age and position peers, and next-season forecasts using synthetic player records.",
  build:"Statsmodels estimates player trajectories and PyMC generates predictive distributions. Streamlit and Plotly display the analysis, while FastAPI serves roster and player reports.",
  points:["Filter players by club and position and review development alongside peers.", "Estimate the probability of reaching an adjustable performance target.", "Compare held-out forecast accuracy against a last-score baseline and inspect interval coverage."],
  stack:["Python", "Statsmodels", "PyMC", "XGBoost", "Streamlit", "Plotly", "FastAPI", "PostgreSQL"],
 },
 spendkit:{
  kicker:"CASE STUDY 22 / MOBILE FINTECH",
  title:"SpendKit",
  summary:"A Flutter demo for reviewing small-business credit, filtering mock transactions and managing virtual cards, built around a reusable design system.",
  build:"Flutter and Dart power the app and shared UI package. Riverpod manages session state, GoRouter guards routes, and SharedPreferences stores settings and card status.",
  points:["Review sample spending by merchant, category and date.", "Reverify the active session before saving a card freeze or unfreeze.", "Preview shared components in light, dark and high-contrast themes and test layout at large text sizes."],
  stack:["Flutter", "Dart", "Riverpod", "GoRouter", "Material 3", "SharedPreferences"],
  url:"https://github.com/meghakn03/SpendKit",
 },
 assetops:{
  kicker:"CASE STUDY 13 / MAINTENANCE OPERATIONS",
  title:"AssetOps",
  summary:"A maintenance workspace that maps equipment dependencies, finds cited guidance in manuals, and records approved work-order changes.",
  build:"FastAPI serves a browser workspace backed by SQLite. RDFLib maps asset dependencies, and FAISS and BM25 rank maintenance records. REST and MCP share permission checks and audit logic.",
  points:["Trace direct and indirect outage effects in the asset graph.", "Search manuals and inspection records and open the cited source passages.", "Confirm a proposed work-order edit and record the change and audit entry in one transaction."],
  stack:["Python", "FastAPI", "RDFLib", "FAISS", "BM25", "SQLite", "MCP", "Docker"],
  url:"https://github.com/meghakn03/EnterpriseKnowledgeGraphAgent",
 },
 clausegate:{
  kicker:"CASE STUDY 14 / CONTRACT OPERATIONS",
  title:"ClauseGate",
  summary:"A contract renewal workspace that cites the governing clause, calculates the notice deadline, and creates a mock reminder after reviewer approval.",
  build:"React and Vite power the TypeScript workspace. Express and Zod handle API requests. Mastra orchestrates retrieval over PGlite and pgvector, and the server verifies the cited source and calculates the deadline.",
  points:["Compare an original agreement with a signed amendment and verify the exact wording behind the deadline.", "Review the proposed reminder date before the server sends it to a mock API.", "Reuse a stable request key after a timeout to recover the original reminder.", "Compare two prompts against the same synthetic regression cases."],
  stack:["TypeScript", "React", "Vite", "Node.js", "Express.js", "Zod", "Mastra", "PGlite", "pgvector"],
  url:"https://github.com/meghakn03/ClauseGate",
 },
 sentinelbridge:{
  kicker:"CASE STUDY 15 / SECURITY EVENT INGESTION",
  title:"SentinelBridge",
  summary:"A monitored connector that normalizes paginated security events and sends them to Splunk, with checkpoints for recovery and a dashboard for run history.",
  build:"Python, FastAPI, HTTPX and Pydantic handle the source API and Splunk HTTP Event Collector. SQLite stores checkpoints and delivery history. Docker Compose runs the connector and simulators locally.",
  points:["Inspect normalized events by severity and view delivery totals in the dashboard.", "Resume from the last completed page and skip known deliveries using stable event IDs.", "Honor Retry-After and report retry activity and delivery outcomes through Prometheus."],
  stack:["Python", "FastAPI", "HTTPX", "Pydantic", "Splunk HEC", "SQLite", "Prometheus", "Docker Compose"],
  url:"https://github.com/meghakn03/SentinelBridge",
 },
 stockflow:{
  kicker:"CASE STUDY 16 / INVENTORY AND ORDER MANAGEMENT",
  title:"StockFlow",
  summary:"An inventory and order workspace that receives stock, reserves available units at confirmation, and reports shipped revenue.",
  build:"C# and ASP.NET Core host interactive Blazor and an authenticated REST API. Entity Framework Core manages SQL Server records. Order transitions, stock changes, and audit events commit together.",
  points:["Track stock on hand, reserved units, and available inventory separately.", "Exercise two concurrent confirmations for the last unit and keep the conflicting order in draft.", "Report shipped revenue and best-selling products using captured order prices.", "Limit catalogue administration and audit history to authorised roles."],
  stack:["C#", "ASP.NET Core", "Blazor", "Entity Framework Core", "SQL Server", "Docker Compose", "GitHub Actions"],
  url:"https://github.com/meghakn03/StockFlow",
 },
 benchtrace:{
  kicker:'CASE STUDY 12 / EMBEDDED TELEMETRY',
  title:'BenchTrace',
  summary:'A workbench for recording ESP32 temperature telemetry, investigating faults and replaying captured data against a different alert threshold.',
  build:'Arduino C++ firmware samples a TMP36 sensor and sends newline-delimited JSON over USB serial. A Python recorder timestamps incoming readings and stores raw frames and parsed values in SQLite. FastAPI serves the React and TypeScript dashboard.',
  points:[
   'Capture from an ESP32 over USB serial or run a deterministic simulator with repeatable faults.',
   'Use boot IDs and sequence numbers to distinguish device restarts from missing readings.',
   'Inspect disconnects, temperature excursions and possible stuck-sensor readings on a timeline.',
   'Replay the same observations at a different threshold and compare alert counts.'
  ],
  stack:['ESP32','Arduino C++','TMP36','USB serial (UART)','Python','FastAPI','SQLite','React','TypeScript','Vite'],
  url:'https://github.com/meghakn03/BenchTrace',
  demo:'assets/demos/benchtrace.mp4',
  demoCaption:'A simulated capture shows missing readings, a possible stuck sensor and a disconnect. Replaying it at a higher threshold changes the temperature alert count.'
 },
 bioforgelab:{kicker:'CASE STUDY 11 / COMPUTATIONAL BIOLOGY',title:'BioForgeLab',summary:'A computational biology workspace for FASTA sequence analysis, protein-solubility regression and reproducible model comparison, with a React experiment dashboard.',build:'React, TypeScript and Plotly present a FastAPI backend with Biopython sequence analysis and scikit-learn Random Forest and Extra Trees models. SQLAlchemy stores datasets and runs in SQLite locally or PostgreSQL in Docker Compose, with optional MLflow experiment tracking.',points:['Analyze protein and DNA FASTA, including GC content, codon usage and translation.','Import labelled solubility data or a pinned, checksum-verified public eSOL training partition with provenance.','Compare held-out MAE, RMSE and R² against a mean baseline, with bootstrap MAE intervals and feature importance.','Check matching held-out IDs when comparing experiments and flag exact dataset overlap for candidate predictions.','The synthetic demo and descriptor-based models support exploration; homology-aware evaluation requires externally supplied clusters.'],stack:['Python','Biopython','scikit-learn','FastAPI','React','TypeScript','Plotly','SQLAlchemy','PostgreSQL','MLflow','Docker Compose'],url:'https://github.com/meghakn03/BioForgeLab',demo:'assets/demos/bioforgelab.mp4',demoCaption:'BioForgeLab workspace walkthrough: sequence analysis, solubility experiments, evaluation and model comparison.'},
 framesight:{kicker:'CASE STUDY 10 / VIDEO INTELLIGENCE',title:'FrameSight',summary:'A computer vision dashboard for detecting and tracking objects in uploaded videos and browser webcam streams, with category statistics and exportable detection analytics.',build:'A Python and Streamlit interface combines YOLO11 detection, OpenCV video decoding and ByteTrack tracking. WebRTC carries browser webcam frames to the Python server, while Pandas supports statistics and CSV exports. Each source/session owns its model and tracker state.',points:['Adjust confidence, inference resolution and category filters for pretrained COCO objects.','Inspect annotated detections, track IDs, category counts and activity over time.','Export summary statistics and per-frame detection records as CSV.','Uploaded videos are processed temporarily; each new run starts a fresh tracker.','Track IDs estimate objects within a run; occlusion, cuts and re-entry can create new IDs for the same object.'],stack:['Python','YOLO11','OpenCV','ByteTrack','Streamlit','WebRTC','Pandas'],url:'https://github.com/meghakn03/FrameSight',demo:'assets/demos/framesight.mp4',demoCaption:'FrameSight detection studio walkthrough: webcam and video analysis, category statistics and tracking. Trimmed to 2:35.'},
 ledger:{kicker:'CASE STUDY 01 / FINTECH OPERATIONS',title:'LedgerLens',summary:'A local-first fintech operations demo for reviewing synthetic card transactions. It does not connect to banking services, move money or use real customer data.',build:'A review dashboard backed by a Python API, deterministic rules for large purchases and transaction bursts, Terraform-provisioned local Kubernetes, Traefik ingress and a Docker workflow. Review notes live in memory and reset when the API restarts.',points:['Synthetic transactions keep the demo safe and repeatable.','Rules flag purchases of $1,000 or more and 4+ transactions in 10 minutes.','A reviewer can add a note to a flagged transaction.','CI builds the frontend and containers, tests the API and rules, and validates Terraform and Kubernetes manifests.'],stack:['Python','React','Terraform','Kubernetes','Docker','GitHub Actions'],url:'https://github.com/meghakn03/LedgerLens',demo:'assets/demos/ledgerlens.mp4',demoCaption:'Review a high-value synthetic transaction and see the open-case count update.'},
 folio:{kicker:'CASE STUDY 02 / DOCUMENT INTELLIGENCE',title:'Folio',summary:'Local-first search and analysis for SEC filings. Upload a PDF or HTML filing, or retrieve recent 10-K and 10-Q reports, then inspect answers alongside their source passages.',build:'A FastAPI backend and React UI join document extraction, page-aware chunking, SQLite metadata, persisted embeddings, semantic retrieval and lexical blending. A human-labeled benchmark helps evaluate retrieval quality against relevant passages.',points:['Search results carry source passages and page citations.','Financial entity patterns find currencies, percentages, dates and named metrics.','A benchmark tracks Precision@K, Recall@K, MRR, Hit Rate@K and mean latency.','Embeddings can run locally, with an optional TF-IDF retrieval mode.'],stack:['Python','FastAPI','React','SQLite','Sentence Transformers','RAG'],url:'https://github.com/meghakn03/Folio',demo:'assets/demos/folio.mp4',demoCaption:'Search a local filing, label supporting evidence and run the retrieval benchmark.'},
 looplab:{kicker:'CASE STUDY 03 / ML EXPERIMENTATION',title:'LoopLab',summary:'A local experiment loop for Fashion-MNIST. A transparent, rule-based agent proposes one untried configuration change, a background worker trains it, and the run is promoted only when validation accuracy beats the current best.',build:'The baseline is a one-hidden-layer MLP. Runs use the same fixed dataset subset and seed, with a short epoch budget. The API tracks each run’s configuration, parent, status, validation accuracy, elapsed time, proposal explanation and promotion decision. Only one run trains at a time.',points:['Each proposal changes exactly one setting from a small, inspectable search space.','The validation gate keeps promotion tied to measured improvement.','A React + Vite dashboard shows the leaderboard and run history.','The local stack uses FastAPI, SQLite and a PyTorch trainer; Fashion-MNIST is downloaded on the first training run.'],stack:['Python','PyTorch','FastAPI','SQLite','React','Vite'],url:'https://github.com/meghakn03/LoopLap',demo:'assets/demos/looplab.mp4',demoCaption:'Ask the local proposer for one change, train it and inspect its promotion decision.'},
 tracescope:{kicker:'CASE STUDY 04 / AGENT OBSERVABILITY',title:'TraceScope',summary:'A local-first trace replay and evaluation workbench for inspecting agent runs, surfacing likely loops and tool failures, replaying saved behavior, and comparing runs.',build:'A React + TypeScript interface and FastAPI/Pydantic API work with a versioned JSON trace format. SQLite stores run indexes and evaluation summaries while full traces are stored as JSON. Deterministic synthetic scenarios make the workflow inspectable without calling a live model, agent, MCP server or tool.',points:['A chronological timeline exposes sanitized arguments, result summaries, errors and latency.','Heuristics flag repeated calls, retries, errors/timeouts, slow calls and high step counts for review.','Replay copies a recorded trace into a new run; it does not execute an agent or tools.','A four-scenario evaluation suite reports transparent checks, methods and denominators.','Trace imports are checked against a versioned schema and common credential patterns are scrubbed.'],stack:['Python','React','TypeScript','FastAPI','SQLite','JSON Schema','Docker Compose'],url:'https://github.com/meghakn03/TraceScope',demo:'assets/demos/tracescope.mp4',demoCaption:'Inspect a loop alert, replay its trace and run deterministic scenario evaluations.'},
 deploypilot:{kicker:'CASE STUDY 05 / KUBERNETES PLATFORM',title:'DeployPilot',summary:'A single-cluster Kubernetes deployment control plane. Submit a validated HTTP workload request and a controller reconciles it into a namespaced Deployment and Service.',build:'A Go API persists namespaced DeploymentRequest custom resources, then a controller reconciles and owns the resulting Kubernetes workloads. The API and controller use separate service accounts and roles. An embedded browser UI, Kustomize manifests, and a one-command kind setup make the platform easy to explore locally.',points:['Namespace and image-registry allowlists and CPU/memory bounds guard accepted requests.','The controller reports desired and ready replicas with Progressing or Available conditions.','Health endpoints and bounded Prometheus metrics support operational monitoring; sample alerts and a Grafana dashboard are included.','Deleting a request removes its owned workloads through Kubernetes garbage collection.','Scope is explicit: one cluster and HTTP workloads; it does not build images, route external traffic, schedule across clusters or roll back releases.'],stack:['Go','Kubernetes','Docker','Kustomize','Prometheus','Grafana','kind'],url:'https://github.com/meghakn03/DeployPilot',demo:'assets/demos/deploypilot.mp4',demoCaption:'Submit an approved local image and watch the Kubernetes controller report readiness.'},
 filingflow:{kicker:'CASE STUDY 06 / DATA ORCHESTRATION',title:'FilingFlow',summary:'An Apache Airflow pipeline that ingests SEC company facts, validates and deduplicates filings, builds a Parquet lake, serves metrics from PostgreSQL and reports run health in a live dashboard.',build:'A daily Airflow DAG coordinates fetch, quality checks, XBRL metric extraction, Parquet lake publication and transactional PostgreSQL loads. DuckDB exposes analytics over the lake. Docker Compose runs the scheduler, webserver, database and dashboard locally.',points:['Airflow task retries use exponential backoff; the demo includes recoverable and exhausted failure scenarios.','Explicit backfills process historical filing intervals, with task logs and run lineage.','Bronze JSON artifacts, typed Silver Parquet and Gold run summaries make each stage inspectable.','Validation quarantines invalid records; deduplication and database keys make replays idempotent.','A dashboard surfaces run status, success rates, filing metrics and alerts.'],stack:['Apache Airflow','Python','Parquet','DuckDB','PostgreSQL','Docker Compose'],url:'https://github.com/meghakn03/FillingFlow',demo:'assets/demos/filingflow.mp4',demoCaption:'Explore the live dashboard: a successful synthetic pipeline run, historical backfills, extracted financial metrics and a failed-run alert.'},
 aerocontrol:{kicker:'CASE STUDY 07 / REAL-TIME SYSTEMS',title:'AeroControl',summary:'A ground control station simulator that streams one shared quadrotor’s live telemetry to every connected operator and accepts guarded flight commands.',build:'A Tokio-based Rust service runs a deterministic vehicle simulation and exposes native gRPC plus gRPC-Web. A Flutter dashboard visualizes flight state and event history. Protocol Buffers define the shared contract, with Nginx proxying browser RPC calls.',points:['A 5 Hz telemetry stream keeps all operator dashboards on the same vehicle state.','Command guards reject unsafe state transitions, including disarming while airborne.','GPS loss during flight triggers hold; low battery or a battery fault triggers automatic landing.','The Flutter client visibly gates controls when telemetry goes stale, then reconnects with bounded backoff.','Docker Compose starts the backend, dashboard and browser RPC proxy together. This is a simulator, not a physical autopilot.'],stack:['Rust','Tokio','Flutter','Dart','gRPC','Protocol Buffers','Docker Compose','Nginx'],url:'https://github.com/meghakn03/AeroControl',demo:'assets/demos/aerocontrol.mp4',demoCaption:'Arm the simulated quadrotor, start a survey, inspect live telemetry and inject a GPS fault to see the safety hold.'},
 gpufleetlab:{kicker:'CASE STUDY 08 / GPU INFRASTRUCTURE',title:'GPUFleetLab',summary:'A GPU fleet management lab for inspecting capacity, workloads, scheduling and team quotas across a simulated cluster.',build:'The walkthrough shows a control plane connected to a local kind GPU cluster with virtual GPU nodes, allocation telemetry, workload queues, team quotas and a Grafana link. The recording establishes the product surface; repository details are still needed to document implementation accurately.',points:['Fleet overview surfaces allocated GPU capacity, running and queued jobs, and average queue wait.','Capacity history and team quotas make sharing and scheduling visible.','Cluster inventory shows per-node health and GPU allocation status.','The interface labels the environment as virtual GPU nodes with no physical hardware.'],stack:['Kubernetes','kind','GPU scheduling','Grafana'],url:'https://github.com/meghakn03/GPUFleetLab',demo:'assets/demos/gpufleetlab.mp4',demoCaption:'GPUFleetLab control-plane walkthrough.'},
 qubitguard:{kicker:'CASE STUDY 09 / QUANTUM ERROR CORRECTION',title:'QubitGuard',summary:'An interactive lab for comparing quantum error-correction strategies and evaluating calibration policies under simulated qubit drift.',build:'The experiment workspace configures a repetition-code distance sweep by selecting code distances, physical error probabilities, measurement rounds, shots per point and a random seed. It compares MWPM with majority vote and no correction, then presents logical failure rates in an observatory chart. The recording shows a completed 90,000-shot run, experiment history, and a QEC field-notes area.',points:['Run a distance sweep across selected code distances and physical error probabilities.','Compare MWPM, majority vote and an uncorrected baseline under the same experiment settings.','Inspect logical error-rate curves, decoder outcomes, sampling volume and runtime.','Reproduce an experiment using its stored random seed and configuration.','Use experiment history and field notes to review results. Compare calibration policies on shared simulated drift paths and track measurement cost alongside gate infidelity.'],stack:['Quantum error correction','Repetition codes','MWPM','Majority vote','Monte Carlo sampling','Experiment visualization','QuTiP','Qiskit'],url:'https://github.com/meghakn03/QubitGuard',demo:'assets/demos/qubitguard.mp4',demoCaption:'Configure a repetition-code experiment, compare decoders and inspect logical error rates.'}
};
const skillGroups={
 ai:[
  ["Gaussian processes", "MatterLoop AI · experiment planning"],
  ["Bayesian optimisation", "MatterLoop AI · acquisition functions"],
  ["Qiskit", "MatterLoop AI · quantum kernel simulation · QubitGuard · calibration validation"],
  ["QuTiP", "QubitGuard · open-system dynamics"],
  ["PyMC", "PlayerPulse · hierarchical Bayesian forecasts"],
  ["XGBoost", "PlayerPulse · performance driver models"],
  ["Statsmodels", "PlayerPulse · mixed-effects models"],
  ["Evidently", "EdgeOps AI · data drift checks"],
  ["llama.cpp", "EdgeOps AI · local model inference"],
  ["Ollama", "EdgeOps AI · local inference comparison"],
  ["Mastra", "ClauseGate · tool orchestration"],
  ["Hybrid retrieval", "AssetOps · BM25 and vector search with reciprocal rank fusion"],
  ["DeepEval", "AssetOps · optional evaluation tooling"],
  ["Stim", "QubitGuard · noisy circuit simulation"],
  ["PyMatching", "QubitGuard · MWPM decoding"],
  ['scikit-learn','BioForgeLab'],['Random Forest / Extra Trees','BioForgeLab · solubility regression'],['Regression evaluation','BioForgeLab · MAE, RMSE, R² and baseline comparison'],['Bootstrap confidence intervals','BioForgeLab'],['Reproducible ML experiments','BioForgeLab · fixed seeds and held-out IDs'],['MLflow','BioForgeLab · optional experiment tracking'],
  ['Computer vision','FrameSight'],['YOLO11','FrameSight · object detection'],['OpenCV','FrameSight · video decoding'],['ByteTrack','FrameSight · multi-object tracking'],['Object detection','FrameSight'],['Multi-object tracking','FrameSight'],
  ['MCP','HyperionWave'],['Agentic workflows','HyperionWave · résumé'],['LLM logic design','Résumé'],['NLP','Hedgwork'],['Pattern recognition','Résumé'],['Behavioral analytics','Résumé'],['RAG','Folio'],['Sentence Transformers','Folio'],['PyTorch','LoopLab'],['Evaluation','Folio · LoopLab'],['Tool-call analytics','HyperionWave'],['AI observability','HyperionWave'],['AWS Rekognition','Shink AI Tech'],['Quantum error correction','QubitGuard · repetition code experiments'],['MWPM decoder','QubitGuard · minimum-weight perfect matching'],['Majority-vote decoder','QubitGuard · baseline decoder'],['Monte Carlo simulation','QubitGuard · repeated-shot experiments']
 ],
 data:[
  ["NumPy", "MatterLoop AI · PlayerPulse"],
  ["PyArrow", "BioForgeLab · typed dataset exports"],
  ["SciPy", "MatterLoop AI · PlayerPulse"],
  ["Principal component analysis", "MatterLoop AI · PlayerPulse"],
  ["K-means", "MatterLoop AI · PlayerPulse"],
  ["Difference-in-differences", "PlayerPulse · programme evaluation"],
  ["RDFLib", "AssetOps · maintenance knowledge graph"],
  ["FAISS", "AssetOps · vector search"],
  ["BM25", "AssetOps · keyword search"],
  ["PGlite", "ClauseGate · embedded PostgreSQL"],
  ["pgvector", "ClauseGate · clause retrieval"],
  ["SQL Server", "StockFlow · inventory and order data"],
  ["Database concurrency", "StockFlow · concurrent inventory reservations"],
  ["Event normalization", "SentinelBridge · security event validation and normalization"],
  ["XBRL", "FilingFlow · financial metric extraction"],
  ['Telemetry ingestion','BenchTrace · timestamped serial readings and SQLite persistence'],
  ['Biopython','BioForgeLab'],['FASTA sequence analysis','BioForgeLab · DNA and protein sequences'],['Data provenance','BioForgeLab · labelled datasets and checksum verification'],
  ['Pandas','FrameSight · detection statistics and CSV exports'],['Video analytics','FrameSight · category counts and activity history'],
  ['Python','Hedgwork · Folio · LoopLab · FilingFlow · FrameSight · BioForgeLab · BenchTrace'],['SQL','Résumé · Folio · FilingFlow'],['Apache Airflow','FilingFlow'],['Data Lake','FilingFlow · Bronze JSON, Silver Parquet and Gold summaries'],['ETL pipelines','FilingFlow · ingestion, transformation and PostgreSQL loads'],['Workflow orchestration','FilingFlow · DAG scheduling, retries and backfills'],['Data quality','FilingFlow · validation, quarantine and deduplication'],['Parquet','FilingFlow'],['DuckDB','FilingFlow'],['PostgreSQL','FilingFlow · BioForgeLab'],['SQLite','Folio · LoopLab · BioForgeLab · BenchTrace'],['Apache Kafka','User-provided skills'],['Redis','User-provided skills'],['Azure SQL','Hedgwork'],['DynamoDB','Hedgwork · Shink AI Tech'],['MongoDB','Shink AI Tech'],['MySQL','Résumé'],['Document extraction','Folio'],['Embeddings','Folio'],['SEC EDGAR','Folio · FilingFlow'],['Data synchronization','Shink AI Tech'],['Retrieval metrics','Folio']
 ],
 platform:[
  ["Nextflow", "BioForgeLab · reproducible data processing"],
  ["Kubeflow", "EdgeOps AI · locally compiled pipeline"],
  ["Vertex AI", "EdgeOps AI · locally compiled pipeline"],
  ["Google Cloud Run", "EdgeOps AI · Terraform configuration"],
  ["k6", "EdgeOps AI · local API load testing"],
  ["Codemagic", "SpendKit · mobile build configuration"],
  ["Splunk HTTP Event Collector", "SentinelBridge · security event delivery"],
  ["Kueue", "GPUFleetLab · Kubernetes scheduling mode"],
  ["KWOK", "GPUFleetLab · Kubernetes node simulation"],
  ['Terraform','LedgerLens'],['Kubernetes','LedgerLens · GPUFleetLab'],['kind','GPUFleetLab · local virtual GPU cluster'],['GPU scheduling','GPUFleetLab'],['Kubernetes deployments','User-provided skills'],['Helm','User-provided skills'],['Kustomize','DeployPilot'],['Docker','LedgerLens · Shink AI Tech · DeployPilot · FilingFlow · AeroControl'],['Apache Airflow','FilingFlow'],['Workflow orchestration','FilingFlow'],['Rust','AeroControl'],['Tokio','AeroControl · async runtime'],['gRPC / gRPC-Web','AeroControl'],['Protocol Buffers','AeroControl'],['Nginx','AeroControl · gRPC-Web proxy'],['Linux','User-provided skills'],['AWS IAM / VPC','User-provided skills'],['Infrastructure as Code','User-provided skills'],['Cloud automation','User-provided skills'],['Prometheus / Grafana','User-provided skills · DeployPilot · GPUFleetLab'],['CI/CD','Shink AI Tech · résumé'],['GitHub Actions','LedgerLens · résumé'],['TeamCity','Résumé'],['Microservices','Hedgwork · Shink AI Tech'],['Serverless','Résumé'],['AWS Lambda','Résumé'],['Amazon S3','Résumé'],['Amazon ECS','Résumé'],['Azure AI Foundry','Résumé'],['System design','Résumé'],['Traefik','LedgerLens']
 ],
 software:[
  ["Django", "LabFlow"],
  ["Django REST Framework", "LabFlow"],
  ["Celery", "LabFlow · background workflow execution"],
  ["Material UI", "LabFlow"],
  ["React Flow", "Agent Trace Dashboard"],
  ["asyncpg", "Agent Trace Dashboard · asynchronous PostgreSQL access"],
  ["OAuth 2.0 with PKCE", "Agent Trace Dashboard · gateway authentication"],
  ["Spring Boot", "EdgeOps AI · telemetry API"],
  ["CMake", "EdgeOps AI · C++ simulator"],
  ["Chart.js", "EdgeOps AI · sensor charts"],
  ["Riverpod", "SpendKit · state management"],
  ["GoRouter", "SpendKit · route guards"],
  ["Material 3", "SpendKit · reusable design system"],
  ["SharedPreferences", "SpendKit · local persistence"],
  ["Flutter golden tests", "SpendKit · visual regression"],
  ["C#", "StockFlow"],
  ["ASP.NET Core", "StockFlow · web application and API"],
  ["Blazor", "StockFlow · interactive workspace"],
  ["Entity Framework Core", "StockFlow · database access"],
  ["Role-based access control", "AssetOps · StockFlow"],
  ["Idempotent API requests", "ClauseGate · reminder retries"],
  ["Zod", "ClauseGate · input validation"],
  ["HTTPX", "SentinelBridge · HTTP client"],
  ["Tonic", "AeroControl · gRPC service"],
  ["Tailwind CSS", "QubitGuard"],
  ["Recharts", "LoopLab · validation accuracy plots"],
  ['ESP32','BenchTrace · TMP36 temperature telemetry'],['Arduino firmware','BenchTrace · C++ firmware for ESP32'],['ADC sampling','BenchTrace · averaged TMP36 readings'],['USB serial (UART)','BenchTrace · newline-delimited JSON frames'],['Fault injection','BenchTrace · deterministic sensor and serial faults'],
  ['Plotly','BioForgeLab · experiment visualization'],['SQLAlchemy','BioForgeLab · dataset and run persistence'],['Pydantic','BioForgeLab · API validation'],
  ['Streamlit','FrameSight'],['WebRTC','FrameSight · browser webcam streaming'],
  ['JavaScript','Résumé · projects'],['TypeScript','Résumé · projects · BioForgeLab'],['Go','DeployPilot'],['Rust','AeroControl'],['Tokio','AeroControl · async runtime'],['Flutter','AeroControl'],['Dart','AeroControl'],['gRPC / gRPC-Web','AeroControl'],['Protocol Buffers','AeroControl'],['Git / Git workflows','User-provided skills'],['Pytest','User-provided skills · BioForgeLab'],['React','LedgerLens · Folio · LoopLab · TraceScope · BioForgeLab · BenchTrace'],['React Native','Résumé'],['Next.js','Résumé'],['Angular','Résumé'],['Node.js','Hedgwork · résumé'],['Express.js','Résumé'],['Flask','Résumé'],['FastAPI','Folio · LoopLab · TraceScope · BioForgeLab · BenchTrace'],['REST APIs','Hedgwork · Folio'],['GraphQL','Résumé'],['WebSockets','Résumé'],['C++','Résumé · BenchTrace'],['Java','Résumé'],['Dashboards','HyperionWave · LedgerLens · AeroControl'],['Technical docs','Résumé'],['Agile / Scrum','Résumé'],['Vite','LoopLab · BioForgeLab · BenchTrace'],['Integration testing','AeroControl · Rust gRPC service · BenchTrace']
 ]
};
let activeSkillGroup='all';
const allSkillsMap=new Map();
Object.values(skillGroups).flat().forEach(([name,source])=>{
 const existing=allSkillsMap.get(name);
 allSkillsMap.set(name,existing?`${existing} · ${source}`:source);
});
const allSkills=[...allSkillsMap.entries()].sort(([a],[b])=>{
 const hash=value=>Math.sin([...value].reduce((sum,char)=>sum+char.charCodeAt(0)*17,0)*127.1)*43758.5453%1;
 return hash(a)-hash(b);
});
function renderSkillBubbles(){
 const portraitSkills=[
  ['Python','Hedgwork · Folio · LoopLab'],['TypeScript','Résumé · projects · BioForgeLab'],['System Design','Résumé'],
  ['Agentic Workflows','HyperionWave · résumé'],['RAG','Folio'],['MCP','HyperionWave'],
  ['SQL','Résumé · Folio · FilingFlow'],['Data Pipelines','Shink AI Tech · FilingFlow'],
  ['Data Lake','FilingFlow'],['Apache Airflow','FilingFlow'],
  ['Docker','LedgerLens · Shink AI Tech'],['Kubernetes','LedgerLens'],['Terraform','LedgerLens']
 ];
 const visible=portraitSkills;
 const rings=[.42];
 const layer=document.querySelector('#skill-bubbles');
 layer.hidden=false;
 layer.classList.add('skill-highlights');
 layer.innerHTML=visible.map(([name,source],index)=>{
   const ringIndex=0;
   return `<span class="skill-bubble bubble-${index%4}" data-ring="${ringIndex}" style="--float-delay:${index*.18}s" title="Shown in: ${source}">${name}</span>`;
 }).join('');
 const stage=document.querySelector('.portrait-stage');
 const stageWidth=stage.clientWidth,stageHeight=stage.clientHeight;
 [...new Set([...layer.children].map(bubble=>bubble.dataset.ring))].forEach(ringKey=>{
  const radius=rings[Number(ringKey)]||rings[rings.length-1];
  const rx=stageWidth*radius,ry=stageHeight*radius;
  const samples=720,points=[],arc=[0];
  for(let step=0;step<=samples;step++){
   const angle=-Math.PI/2+step/samples*Math.PI*2;
   const point={angle,x:Math.cos(angle)*rx,y:Math.sin(angle)*ry};
   points.push(point);
   if(step)arc.push(arc[step-1]+Math.hypot(point.x-points[step-1].x,point.y-points[step-1].y));
  }
  const bubbles=[...layer.children].filter(bubble=>bubble.dataset.ring===ringKey);
  const initialWidths=bubbles.map(bubble=>bubble.getBoundingClientRect().width);
  const scale=Math.min(1,(arc[samples]-bubbles.length*8)/initialWidths.reduce((sum,width)=>sum+width,0));
  if(scale<1)bubbles.forEach(bubble=>{bubble.style.fontSize=`${8*scale}px`;bubble.style.padding=`${5*scale}px ${7*scale}px`;});
  const widths=bubbles.map(bubble=>bubble.getBoundingClientRect().width+8);
  const gap=Math.max(1,(arc[samples]-widths.reduce((sum,width)=>sum+width,0))/bubbles.length);
  let distance=gap/2;
  bubbles.forEach((bubble,index)=>{
   const target=distance+widths[index]/2;
   let step=1;while(step<samples&&arc[step]<target)step++;
   const fraction=(target-arc[step-1])/(arc[step]-arc[step-1]);
   const angle=points[step-1].angle+(points[step].angle-points[step-1].angle)*fraction;
   bubble.style.left=`${50+Math.cos(angle)*radius*100}%`;
   bubble.style.top=`${50+Math.sin(angle)*radius*100}%`;
   distance+=widths[index]+gap;
  });
 });
}
function renderSkillExplorer(){
 const search=document.querySelector('#skill-search').value.trim().toLowerCase();
 const groups=activeSkillGroup==='all'?Object.entries(skillGroups):[[activeSkillGroup,skillGroups[activeSkillGroup]||[]]];
 let shown=0;
 document.querySelector('#all-skill-groups').innerHTML=groups.map(([group,items])=>{
  const matches=items.filter(([name,source])=>`${name} ${source}`.toLowerCase().includes(search));
  shown+=matches.length;
  return matches.length?`<section class="all-skill-group"><h3>${{ai:'AI + MACHINE LEARNING',data:'DATA ENGINEERING + RETRIEVAL',platform:'PLATFORM + CLOUD',software:'SOFTWARE ENGINEERING'}[group]}</h3><div>${matches.map(([name,source])=>`<span class="all-skill-tag" title="Shown in: ${source}">${name}</span>`).join('')}</div></section>`:'';
 }).join('');
 document.querySelector('#skill-count').textContent=`${shown} SKILLS${search?` MATCHING “${search.toUpperCase()}”`:activeSkillGroup==='all'?' ACROSS ALL DISCIPLINES':` IN ${activeSkillGroup.toUpperCase()}`}`;
}
document.querySelectorAll('.skill-orbit-tab').forEach(button=>button.addEventListener('click',()=>{
 activeSkillGroup=button.dataset.skillGroup;
 document.querySelectorAll('.skill-orbit-tab').forEach(tab=>{const active=tab===button;tab.classList.toggle('active',active);tab.setAttribute('aria-pressed',String(active));});
 renderSkillExplorer();
}));
renderSkillBubbles();
renderSkillExplorer();
document.querySelector('#skill-search').addEventListener('input',renderSkillExplorer);
document.addEventListener('keydown',event=>{
 if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){
  event.preventDefault();
  document.querySelector('#skill-search').focus();
 }
});
window.addEventListener('resize',renderSkillBubbles);

const themeToggle=document.querySelector('.theme-toggle');
const savedTheme=localStorage.getItem('portfolio-theme');
if(savedTheme==='dark')document.body.dataset.theme='dark';
function syncThemeControl(){
 const dark=document.body.dataset.theme==='dark';
 themeToggle.setAttribute('aria-pressed',String(dark));
 themeToggle.setAttribute('aria-label',`Switch to ${dark?'light':'dark'} theme`);
 themeToggle.querySelector('.theme-toggle-face').textContent=dark?'☾':'☼';
 themeToggle.querySelector('.theme-toggle-label').textContent=dark?'NIGHT MODE':'DAY MODE';
 document.querySelector('meta[name="theme-color"]').content=dark?'#171717':'#f5f5f5';
}
syncThemeControl();
themeToggle.addEventListener('click',()=>{
 document.body.dataset.theme=document.body.dataset.theme==='dark'?'light':'dark';
 localStorage.setItem('portfolio-theme',document.body.dataset.theme);
 syncThemeControl();
});

let pointerTarget={x:50,y:45},pointerGlow={x:50,y:45},pointerFrame=0;
function moveAmbientGlow(event){
 pointerTarget={x:event.clientX/window.innerWidth*100,y:event.clientY/window.innerHeight*100};
 if(pointerFrame)return;
 const animate=()=>{
  pointerGlow.x+=(pointerTarget.x-pointerGlow.x)*.12;
  pointerGlow.y+=(pointerTarget.y-pointerGlow.y)*.12;
  document.body.style.setProperty('--pointer-x',`${pointerGlow.x.toFixed(2)}%`);
  document.body.style.setProperty('--pointer-y',`${pointerGlow.y.toFixed(2)}%`);
  if(Math.abs(pointerTarget.x-pointerGlow.x)>.15||Math.abs(pointerTarget.y-pointerGlow.y)>.15)pointerFrame=requestAnimationFrame(animate);
  else pointerFrame=0;
 };
 pointerFrame=requestAnimationFrame(animate);
}
window.addEventListener('pointermove',moveAmbientGlow,{passive:true});
let fluidTouchTimer=0;
window.addEventListener('pointerdown',event=>{
 if(event.pointerType==='mouse'&&event.button!==0)return;
 document.body.style.setProperty('--touch-x',`${event.clientX/window.innerWidth*100}%`);
 document.body.style.setProperty('--touch-y',`${event.clientY/window.innerHeight*100}%`);
 document.body.classList.remove('fluid-touch');
 requestAnimationFrame(()=>document.body.classList.add('fluid-touch'));
 clearTimeout(fluidTouchTimer);
 fluidTouchTimer=setTimeout(()=>document.body.classList.remove('fluid-touch'),1050);
},{passive:true});

function filterProjects(role){
  document.querySelectorAll('.project-card').forEach(card=>{
    const roles=card.dataset.roles.split(',');
    card.classList.toggle('hidden',role!=='all'&&!roles.includes(role));
  });
  const count=[...document.querySelectorAll('.project-card')].filter(card=>!card.classList.contains('hidden')).length;
  const label=role==='all'?'across AI, data, platform and software engineering':`for ${({ai:'AI engineering',data:'data engineering',platform:'platform engineering',software:'software engineering'})[role]}`;
  document.querySelector('#project-summary').textContent=`${count} hands-on ${count===1?'project':'projects'} ${label}.`;
}
document.querySelectorAll('.project-filter').forEach(button=>button.addEventListener('click',()=>{
  const role=button.dataset.projectRole;
  document.querySelectorAll('.project-filter').forEach(tab=>{
    const active=tab===button;
    tab.classList.toggle('active',active);
    tab.setAttribute('aria-pressed',String(active));
  });
  filterProjects(role);
}));
document.querySelectorAll('.role-tab').forEach(button=>button.addEventListener('click',()=>{
  const role=roleContent[button.dataset.role];
  document.querySelectorAll('.role-tab').forEach(tab=>{const active=tab===button;tab.classList.toggle('active',active);tab.setAttribute('aria-selected',String(active));});
  document.querySelector('.detail-label').textContent=`PROJECTS + EXPERIENCE / ${role.label}`;
  document.querySelector('#role-heading').textContent=role.heading;
  document.querySelector('#role-description').textContent=role.description;
  document.querySelector('#role-tags').innerHTML=role.tags.map(tag=>`<span>${tag}</span>`).join('');
  filterProjects(button.dataset.role);
  document.querySelectorAll('.project-filter').forEach(tab=>{
    const active=tab.dataset.projectRole===button.dataset.role;
    tab.classList.toggle('active',active);
    tab.setAttribute('aria-pressed',String(active));
  });
}));
const projectScreenshots = {
  agenttrace: [
    "Illustrative session timeline with synthetic events.",
    "Chronological events show the original attempt and subsequent recovery.",
    "Each trace event can include a trigger and alternatives recorded at the decision point.",
    "Example of the event dependency from a timeout to a retry.",
    "The replay state moves from a pending read to a completed result.",
    "The replay cursor selects one recorded step at a time.",
    "An example context diff shows a tool result added between two model calls.",
    "Representative scenarios covered by the context diff tests.",
    "When the narrative times out, the analyser still returns its deterministic checks.",
  ],
  edgeopsai: [
    "The Angular dashboard shows the 100-machine fleet, open incidents, and the active model from the verified local run.",
    "The selected machine’s vibration history and threshold explanation appear alongside the incident list.",
    "Grafana renders four panels from Prometheus samples captured during the native run.",
  ],
  labflow: [
    "The overview shows three saved workflows and the outcomes of the two demo runs.",
    "The editor shows the ordered dispense, mix, and measurement steps before launch.",
    "The run monitor records all three completed steps and the synthetic absorbance result.",
    "The monitor shows the initial fault and the retry scheduled after a two-second delay.",
    "The failure view records the third attempt and the audit event for the exhausted retry budget.",
    "Run history retains both demo outcomes and their workflow revisions.",
  ],
  matterloopai: [
    "The lab overview brings the research mission, approval checkpoint, live or recorded signal and model comparisons into one workspace.",
    "The approved run streams signal samples while the dashboard shows the selected conditions and queue state.",
    "A recorded signal can be replayed from the experiment view after the acquisition ends.",
    "The demo audit records the multi-factor mission, its approved conditions and the locally simulated Qiskit batch.",
    "The mission specifies the target area and approved run budget.",
    "The measurement table records conditions and measured outcomes.",
    "The demo camera view plots a fixture trace with calibrated area values. It demonstrates the import and scoring workflow using illustrative data.",
    "The shadow comparison includes exact and finite-shot simulation, a circuit without entangling gates and imported Qiskit results.",
    "The forecast table scores predictions against the recorded run. The screenshot uses fixture camera traces and a local Qiskit simulator report.",
    "The dashboard reports separate synthetic benchmarks for the virtual formulation objective and the physical multi-factor design.",
    "The material behaviour map links simulated signal fingerprints to individual experiments for inspection and replay.",
  ],
  playerpulse: [
    "Player 001’s observed scores, peer average and next-season prediction interval from the project snapshot.",
    "K-means groups players by performance, development rate, training hours and availability. The plot shows the first two principal components.",
    "The 2026 holdout compares forecast error with the last-score baseline and observed coverage with the nominal interval.",
  ],
  spendkit: [
    "The dashboard shows available credit and spending by category. Activity shows sample transactions filtered by merchant.",
    "The verification dialog precedes the card change. The frozen status appears after the update is saved locally.",
    "Settings stores accessibility preferences. The gallery previews shared components in the active theme.",
  ],
  aerocontrol: [
    "The ground station is receiving live simulated telemetry while the vehicle is disarmed.",
    "During the mission the dashboard shows current flight values, route progress, and recent altitude and speed history.",
    "GPS loss switches the simulated vehicle to Hold and raises a navigation alert.",
    "The battery alert appears as the simulator switches to Landing.",
    "The interrupted link disables controls and leaves the last telemetry visible.",
    "Live telemetry and the ground controls return after reconnecting.",
  ],
  assetops: [
    "The dashboard brings asset health, open work orders, and knowledge sources together.",
    "The registry shows six assets and lets operators search or filter by status.",
    "The graph shows the dependency paths and lists all four affected assets beside the selected panel.",
    "A vibration search surfaces matching material in the knowledge library.",
    "The assistant quotes two passages and names the search tool it used.",
    "A citation opens the original pump manual passage and identifies the linked asset.",
    "The work-order queue shows status, priority, due date, and assigned technician.",
    "The browser assistant asks the operator to confirm the exact change.",
    "A viewer can inspect the completed order with read-only controls.",
    "The admin audit trail records the actor and the change from in progress to completed.",
  ],
  benchtrace: [
    "A completed mixed-fault run. The chart breaks at a sequence gap, and the timeline shows what happened and when.",
    "USB serial setup accepts a port for a connected ESP32.",
    "Simulator setup lets the operator choose a fault scenario and alert threshold.",
    "During capture, the dashboard updates the temperature plot and shows the most recent sample and reading count.",
    "The recorded timeline places all four events in order.",
    "Replay compares alert counts across the whole trace at the recorded and proposed thresholds.",
    "Selecting Missing readings jumps the replay cursor to the first fault and shows the trace up to that point.",
  ],
  bioforgelab: [
    "The data workbench shows a public-source dataset and its rerun with matching content fingerprints.",
    "Three public inputs were verified: UniProt P69905 FASTA and RCSB 1CRN in PDB and mmCIF formats.",
    "The local public-data example produced two completed runs; its rerun reused three Python checkpoints.",
    "The feature preview retains source hashes and marks missing solubility labels explicitly. The lineage view follows raw files through the recorded processing implementation to the versioned dataset.",
    "The dataset card records the size, grouping, and synthetic provenance.",
    "The training form records model family, seed, tree count, and hold-out fraction.",
    "The scatter plot shows prediction errors, and the bar chart ranks feature importance.",
    "The comparison shows evaluation metrics and confirms a matched test set.",
    "Candidate results distinguish tree disagreement from a calibrated prediction interval.",
    "The DNA example shows the uploaded collection and nucleotide composition.",
    "The existing deterministic evidence summary references the selected ML experiment and its dataset limits.",
  ],
  clausegate: [
    "Renewal workspace with the Northstar review question, contract and prompt controls, and quick-start examples.",
    "Northstar’s original agreement gives 30 days’ notice. The signed amendment replaces it with 60 days.",
    "The review shows the exact passage, the source section, and the calculated deadline.",
    "The proposed date and deadline are visible before the reviewer approves or declines.",
    "After approval, the workspace displays the mock API receipt.",
    "The activity log records approval, timeout, retry, and recovery of the original reminder.",
    "The comparison shows the baseline citation failure and the current prompt passing all three scenarios.",
    "The retry test also checks that concurrent approvals return the same reminder.",
    "Meridian returns a no-clause result.",
    "Atlas Cloud records a declined reminder.",
  ],
  deploypilot: [
    "The dashboard shows deployment requests and health counts for the selected namespace. Screenshots are from the recorded local demo.",
    "The demo submits an approved local image, one replica, and an HTTP readiness path.",
    "The dashboard shows the saved request as Progressing with 0 of 1 replicas ready.",
    "The same request becomes Healthy with 1 of 1 replicas ready. The detail view names the managed Deployment and Service.",
  ],
  filingflow: [
    "The live dashboard shows a PostgreSQL connection, pipeline stages, and results from the synthetic demo.",
    "The dashboard displays the path from raw filing data to analysis and serving.",
    "The dashboard shows the metric, accession, date context, and original XBRL concept.",
    "The run table shows three historical intervals, the repeat run, and the failed callback demonstration.",
    "The dashboard shows the failure alert and the fetch task that raised it.",
    "Airflow shows the seven completed tasks in the FilingFlow DAG test.",
  ],
  folio: [
    "The research workspace shows the indexed corpus, ranked source passages, and options for adding another report.",
    "The workspace offers local file upload or SEC EDGAR lookup by ticker.",
    "The library lists the two indexed files and their passage counts.",
    "Folio rejects an upload that contains too little readable text.",
    "Data health records one failed attempt and one skipped duplicate.",
    "The lineage table tracks ingestion stages, outcomes, and the input hash.",
    "The top result shows the original text, highlighted figures, the report filename, and page number.",
    "The benchmark reports retrieval metrics for three labeled questions against this small demo corpus.",
  ],
  framesight: [
    "Recorded demo — people detected in a beach video, with category labels, confidence scores and tracking IDs.",
    "Recorded demo — upload controls and the detection settings, including the Person category filter.",
    "Recorded beach demo — 6 detections in the latest frame, 16 track IDs, 91 processed frames and 488 person observations.",
    "Recorded dog demo — the dashboard shows one track ID over 623 processed frames, with an activity chart and both CSV export controls.",
  ],
  gpufleetlab: [
    "The dashboard shows simulated allocation, team quotas, and node inventory.",
    "Team A borrows eight idle slots and uses the full fleet.",
    "The urgent job runs and the two displaced jobs return to the queue.",
    "The completed urgent workload releases its allocation so queued work can resume.",
    "The inventory marks the failed node and shows the reduced available capacity.",
    "The activity log records the interruption, node failure, admission, and preemption events.",
    "The recovered inventory shows all four nodes healthy.",
    "The job form accepts a GPU type, count, priority, team, and simulated duration.",
    "The workload stays queued with an explanation for its H100 request.",
  ],
  ledger: [
    "The connected dashboard shows transactions, open cases, and the active alert rules.",
    "The review queue focuses on transactions that still need attention.",
    "The dashboard shows the high-value and transaction-velocity rules.",
    "The $892.40 purchase was flagged because the synthetic record showed four transactions in eight minutes.",
    "The note is entered alongside the high-value alert before marking the case reviewed.",
    "Reopening the case after reload shows the saved note and Reviewed status.",
    "The Reviewed filter and case ID search isolate the transaction for export.",
    "The API metrics show a successful POST for the review submission.",
  ],
  looplab: [
    "The dashboard after four completed experiments, with 83.20 percent as the best validation accuracy.",
    "The initial workspace prompts the user to run a baseline before proposing changes.",
    "The baseline configuration and score are recorded in experiment history.",
    "The agent banner shows the experiment in progress.",
    "The lower learning rate scored below the baseline and was not promoted.",
    "The higher learning rate became the new best on this validation split.",
    "The custom run changes the number of epochs using the best model settings.",
    "History retains each configuration, validation score, and decision.",
  ],
  qubitguard: [
    "The original error-correction workspace shows a completed repetition-code sweep on a logarithmic scale.",
    "The configuration records code, distance, noise, rounds, shots, decoders, and seed.",
    "The results table lists rates, intervals, and decoding times for the benchmark cells.",
    "The syndrome explorer displays the detector-event grid for one sampled shot.",
    "The Gaussian-process policy tracks measured frequency estimates and applies a correction after a simulated jump. The dashed line is hidden evaluator truth; shading shows approximate estimate uncertainty.",
    "The QEC workspace retains its original reproducibility details alongside the decoder benchmark.",
    "Saved QEC experiments remain available in their own history; calibration runs use a separate SQLite table.",
  ],
  sentinelbridge: [
    "The dashboard after a successful demo run shows delivery totals, retry attempts, the saved checkpoint, and the severity distribution.",
    "The event feed filtered to high-severity records.",
    "A denied privileged-role attempt, with the normalized fields and JSON available for inspection.",
    "The dashboard shows an active ingestion while the connector processes the source pages.",
    "Run history shows 12 deliveries and two retries in the first run, followed by zero deliveries in the second.",
    "The local metrics endpoint reports the same delivery and retry totals as the dashboard.",
  ],
  stockflow: [
    "The overview shows shipped revenue, orders, catalogue size, and products near their reorder level.",
    "Inventory displays the difference between stock on hand, reserved units, and units available to sell.",
    "A stock receipt records the delivery reference and quantity.",
    "A draft connects a customer to a product, quantity, and captured price.",
    "The winning order shows Confirmed. The unit is reserved for that customer.",
    "The other draft shows a stock conflict identifying the product.",
    "The fulfilled order shows Shipped after its reserved unit is consumed.",
    "The reports show monthly shipped revenue and product rankings.",
    "The audit history records who received, confirmed, cancelled, and shipped stock.",
    "The customer directory shows searchable records used in order creation.",
    "The staff view communicates the audit-history restriction.",
  ],
  tracescope: [
    "The trace explorer shows the selected synthetic run, its alerts, and the event timeline.",
    "The alert panel shows the repeated-call window, retry threshold, and supporting event IDs.",
    "Expanding an event reveals the exact calculator expression recorded in the trace.",
    "The expanded error shows the tool failure code and message.",
    "A latency alert identifies the slow tool call and links to the source event.",
    "The replay is identifiable as a separate run in the explorer.",
    "The comparison highlights four removed calls and shows the recorded duration, token count, and outcome.",
    "The baseline passed 3 of 4 cases, with the repeated-call case failing.",
    "The corrected profile passed all four cases, with no loop flagged in the test suite.",
  ],
};
const dialog=document.querySelector('#case-modal');
const gallery = document.querySelector('#modal-screenshots');
const screenshotLink = document.querySelector('#screenshot-link');
const screenshotImage = document.querySelector('#screenshot-image');
const screenshotCaption = document.querySelector('#screenshot-caption');
const screenshotStatus = document.querySelector('#screenshot-status');
const previousScreenshot = document.querySelector('#screenshot-previous');
const nextScreenshot = document.querySelector('#screenshot-next');
let screenshotProject = '';
let screenshotIndex = 0;

function showScreenshot(index) {
  const captions = projectScreenshots[screenshotProject] ?? [];
  gallery.hidden = captions.length === 0;
  if (!captions.length) return;

  screenshotIndex = (index + captions.length) % captions.length;
  const src = `assets/screenshots/${screenshotProject}-${screenshotIndex + 1}.png`;
  screenshotLink.href = src;
  screenshotImage.src = src;
  screenshotCaption.textContent = captions[screenshotIndex];
  screenshotStatus.textContent = `${screenshotIndex + 1} of ${captions.length}`;
  previousScreenshot.hidden = nextScreenshot.hidden = captions.length < 2;
}

previousScreenshot.addEventListener('click', () => showScreenshot(screenshotIndex - 1));
nextScreenshot.addEventListener('click', () => showScreenshot(screenshotIndex + 1));

document.querySelectorAll('.project-open').forEach(button=>button.addEventListener('click',()=>{
  const project=cases[button.dataset.project];
  if(!project){console.error(`Missing case study: ${button.dataset.project}`);return;}
  document.querySelector('#modal-kicker').textContent=project.kicker;
  document.querySelector('#modal-title').textContent=project.title;
  document.querySelector('#modal-summary').textContent=project.summary;
  document.querySelector('#modal-build').textContent=project.build;
  document.querySelector('#modal-points').innerHTML=project.points.map(point=>`<li>${point}</li>`).join('');
  document.querySelector('#modal-stack').innerHTML=project.stack.map(item=>`<span>${item}</span>`).join('');
  screenshotProject = button.dataset.project;
  showScreenshot(0);
  dialog.scrollTop = 0;
  const demoSection=document.querySelector('#modal-demo');
  const demoVideo=document.querySelector('#modal-demo-video');
  demoSection.hidden=!project.demo;
  if(project.demo){demoVideo.src=project.demo;document.querySelector('#modal-demo-caption').textContent=project.demoCaption;demoVideo.load();}
  const link = document.querySelector('.modal-repo');
  link.hidden = !project.url;
  if (project.url) link.href = project.url;
  else link.removeAttribute('href');
  if(typeof dialog.showModal==='function')dialog.showModal();
  else dialog.setAttribute('open','');
}));
document.querySelector('.modal-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{const video=document.querySelector('#modal-demo-video');video.pause();video.removeAttribute('src');video.load();});
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});

// Keep the résumé available as a normal PDF link when JavaScript is disabled.
const resumePreview = document.querySelector('#resume-preview');
document.querySelector('#resume-preview-open').addEventListener('click', event => {
  if (typeof resumePreview.showModal !== 'function') return;
  event.preventDefault();
  resumePreview.showModal();
});
document.querySelector('.resume-preview-close').addEventListener('click', () => resumePreview.close());
resumePreview.addEventListener('click', event => {
  if (event.target !== resumePreview) return;
  const bounds = resumePreview.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) resumePreview.close();
});
