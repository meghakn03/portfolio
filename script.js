const roleContent={
  ai:{label:'AI ENGINEER',heading:'Make intelligent systems observable.',description:'TraceScope replays agent runs and flags loops, tool failures and latency; LoopLab tests one proposed model change at a time behind a promotion gate. QubitGuard visualizes quantum error correction experiments and decoder comparisons. FrameSight detects and tracks objects in videos and webcam streams. BioForgeLab compares protein-solubility regression experiments. At HyperionWave, I designed MCP decision logic and built a dashboard to surface tool-call patterns and anomalies.',tags:['TraceScope','LoopLab','QubitGuard','Experiment observability'],projects:['ledger','folio','looplab','tracescope','qubitguard','framesight','bioforgelab']},
  data:{label:'DATA ENGINEER',heading:'Make information useful and traceable.',description:'FilingFlow orchestrates SEC data ingestion into a Parquet and DuckDB lake, with PostgreSQL serving tables. Folio grounds answers in filings; LedgerLens applies deterministic rules to synthetic transactions. FrameSight turns video detections into category statistics and CSV exports. At Shink AI Tech, I built MongoDB and DynamoDB synchronization.',tags:['FilingFlow','Apache Airflow','Parquet','DuckDB'],projects:['folio','ledger','tracescope','filingflow','framesight','bioforgelab','benchtrace']},
  platform:{label:'PLATFORM ENGINEER',heading:'Build the path from code to confidence.',description:'DeployPilot reconciles Kubernetes deployment requests; FilingFlow schedules, retries and monitors a multi-stage data pipeline. AeroControl streams live telemetry through a resilient gRPC service. GPUFleetLab explores GPU fleet operations. At Shink AI Tech, I containerized microservices and implemented CI/CD pipelines.',tags:['DeployPilot','AeroControl','GPUFleetLab','Kubernetes'],projects:['ledger','tracescope','deploypilot','filingflow','aerocontrol','gpufleetlab']},
  software:{label:'SOFTWARE ENGINEER',heading:'Ship the whole experience.',description:'Across Folio, TraceScope, LoopLab, LedgerLens, DeployPilot, FilingFlow, AeroControl, GPUFleetLab, QubitGuard, FrameSight, BioForgeLab and BenchTrace, I build user interfaces, APIs and the systems behind them. At Hedgwork, I was the sole engineer on a skill intelligence platform, delivering end-to-end features across frontend, backend, AI assistants, NLP chatbots and REST APIs.',tags:['Twelve projects','Embedded telemetry','Flutter','Rust'],projects:['ledger','folio','looplab','tracescope','deploypilot','filingflow','aerocontrol','gpufleetlab','qubitguard','framesight','bioforgelab','benchtrace']}
};
const cases={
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
 qubitguard:{kicker:'CASE STUDY 09 / QUANTUM ERROR CORRECTION',title:'QubitGuard',summary:'An interactive lab for exploring repetition codes, estimating logical error rates and comparing decoding strategies under configurable physical noise.',build:'The experiment workspace configures a repetition-code distance sweep by selecting code distances, physical error probabilities, measurement rounds, shots per point and a random seed. It compares MWPM with majority vote and no correction, then presents logical failure rates in an observatory chart. The recording shows a completed 90,000-shot run, experiment history, and a QEC field-notes area.',points:['Run a distance sweep across selected code distances and physical error probabilities.','Compare MWPM, majority vote and an uncorrected baseline under the same experiment settings.','Inspect logical error-rate curves, decoder outcomes, sampling volume and runtime.','Reproduce an experiment using its stored random seed and configuration.','Use experiment history and field notes to review and contextualize results.'],stack:['Quantum error correction','Repetition codes','MWPM','Majority vote','Monte Carlo sampling','Experiment visualization'],url:'https://github.com/meghakn03/QubitGuard',demo:'assets/demos/qubitguard.mp4',demoCaption:'Configure a repetition-code experiment, compare decoders and inspect logical error rates.'}
};
const skillGroups={
 ai:[
  ['scikit-learn','BioForgeLab'],['Random Forest / Extra Trees','BioForgeLab · solubility regression'],['Regression evaluation','BioForgeLab · MAE, RMSE, R² and baseline comparison'],['Bootstrap confidence intervals','BioForgeLab'],['Reproducible ML experiments','BioForgeLab · fixed seeds and held-out IDs'],['MLflow','BioForgeLab · optional experiment tracking'],
  ['Computer vision','FrameSight'],['YOLO11','FrameSight · object detection'],['OpenCV','FrameSight · video decoding'],['ByteTrack','FrameSight · multi-object tracking'],['Object detection','FrameSight'],['Multi-object tracking','FrameSight'],
  ['MCP','HyperionWave'],['Agentic workflows','HyperionWave · résumé'],['LLM logic design','Résumé'],['NLP','Hedgwork'],['Pattern recognition','Résumé'],['Behavioral analytics','Résumé'],['RAG','Folio'],['Sentence Transformers','Folio'],['PyTorch','LoopLab'],['Evaluation','Folio · LoopLab'],['Tool-call analytics','HyperionWave'],['AI observability','HyperionWave'],['AWS Rekognition','Shink AI Tech'],['Quantum error correction','QubitGuard · repetition code experiments'],['MWPM decoder','QubitGuard · minimum-weight perfect matching'],['Majority-vote decoder','QubitGuard · baseline decoder'],['Monte Carlo simulation','QubitGuard · repeated-shot experiments']
 ],
 data:[
  ['Telemetry ingestion','BenchTrace · timestamped serial readings and SQLite persistence'],
  ['Biopython','BioForgeLab'],['FASTA sequence analysis','BioForgeLab · DNA and protein sequences'],['Data provenance','BioForgeLab · labelled datasets and checksum verification'],
  ['Pandas','FrameSight · detection statistics and CSV exports'],['Video analytics','FrameSight · category counts and activity history'],
  ['Python','Hedgwork · Folio · LoopLab · FilingFlow · FrameSight · BioForgeLab · BenchTrace'],['SQL','Résumé · Folio · FilingFlow'],['Apache Airflow','FilingFlow'],['Data Lake','FilingFlow · Bronze JSON, Silver Parquet and Gold summaries'],['ETL pipelines','FilingFlow · ingestion, transformation and PostgreSQL loads'],['Workflow orchestration','FilingFlow · DAG scheduling, retries and backfills'],['Data quality','FilingFlow · validation, quarantine and deduplication'],['Parquet','FilingFlow'],['DuckDB','FilingFlow'],['PostgreSQL','FilingFlow · BioForgeLab'],['SQLite','Folio · LoopLab · BioForgeLab · BenchTrace'],['Apache Kafka','User-provided skills'],['Redis','User-provided skills'],['Azure SQL','Hedgwork'],['DynamoDB','Hedgwork · Shink AI Tech'],['MongoDB','Shink AI Tech'],['MySQL','Résumé'],['Document extraction','Folio'],['Embeddings','Folio'],['SEC EDGAR','Folio · FilingFlow'],['Data synchronization','Shink AI Tech'],['Retrieval metrics','Folio']
 ],
 platform:[
  ['Terraform','LedgerLens'],['Kubernetes','LedgerLens · GPUFleetLab'],['kind','GPUFleetLab · local virtual GPU cluster'],['GPU scheduling','GPUFleetLab'],['Kubernetes deployments','User-provided skills'],['Helm','User-provided skills'],['Kustomize','DeployPilot'],['Docker','LedgerLens · Shink AI Tech · DeployPilot · FilingFlow · AeroControl'],['Apache Airflow','FilingFlow'],['Workflow orchestration','FilingFlow'],['Rust','AeroControl'],['Tokio','AeroControl · async runtime'],['gRPC / gRPC-Web','AeroControl'],['Protocol Buffers','AeroControl'],['Nginx','AeroControl · gRPC-Web proxy'],['Linux','User-provided skills'],['AWS IAM / VPC','User-provided skills'],['Infrastructure as Code','User-provided skills'],['Cloud automation','User-provided skills'],['Prometheus / Grafana','User-provided skills · DeployPilot · GPUFleetLab'],['CI/CD','Shink AI Tech · résumé'],['GitHub Actions','LedgerLens · résumé'],['TeamCity','Résumé'],['Microservices','Hedgwork · Shink AI Tech'],['Serverless','Résumé'],['AWS Lambda','Résumé'],['Amazon S3','Résumé'],['Amazon ECS','Résumé'],['Azure AI Foundry','Résumé'],['System design','Résumé'],['Traefik','LedgerLens']
 ],
 software:[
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
const dialog=document.querySelector('#case-modal');
document.querySelectorAll('.project-open').forEach(button=>button.addEventListener('click',()=>{
  const project=cases[button.dataset.project];
  if(!project){console.error(`Missing case study: ${button.dataset.project}`);return;}
  document.querySelector('#modal-kicker').textContent=project.kicker;
  document.querySelector('#modal-title').textContent=project.title;
  document.querySelector('#modal-summary').textContent=project.summary;
  document.querySelector('#modal-build').textContent=project.build;
  document.querySelector('#modal-points').innerHTML=project.points.map(point=>`<li>${point}</li>`).join('');
  document.querySelector('#modal-stack').innerHTML=project.stack.map(item=>`<span>${item}</span>`).join('');
  const demoSection=document.querySelector('#modal-demo');
  const demoVideo=document.querySelector('#modal-demo-video');
  demoSection.hidden=!project.demo;
  if(project.demo){demoVideo.src=project.demo;document.querySelector('#modal-demo-caption').textContent=project.demoCaption;demoVideo.load();}
  const link=document.querySelector('.modal-repo');link.href=project.url;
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
