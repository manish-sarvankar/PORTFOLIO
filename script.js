/*
  MANISH.SEC — Portfolio content and interactions
  Update profile links and placeholders before publishing.
*/
const projects = [
  {
    id:"trend-edr", number:"01", category:"endpoint", label:"ENDPOINT SECURITY",
    icon:"◈", title:"Trend Vision One — Endpoint Security, EDR & XDR",
    summary:"Structured endpoint protection and detection policies to improve visibility, investigate suspicious activity and strengthen device controls.",
    tags:["Trend Vision One","EDR / XDR","Endpoint"],
    why:"The organization wanted stronger protection across endpoints and servers, better visibility into suspicious activity, and more control over devices and applications.",
    objective:"Establish consistent malware scanning, threat detection and response, and device/application controls through a central security platform.",
    tools:["Trend Vision One","Endpoint Security","EDR / XDR","Log collector server","Vendor knowledge-base guidance"],
    work:["Created a log collector server to centralise endpoint security and antivirus logs.","Configured anti-malware scan policies and scheduled weekly scans.","Built policies for Advanced Threat Protection and Detection & Response.","Configured exception lists, agent settings and Vulnerability Protection.","Configured Device Control and Application Control policies.","Reviewed risk exposure, attack surface information, threat intelligence and investigation views."],
    skills:["Endpoint security policy design","Alert triage and investigation","EDR/XDR visibility","Risk and exposure review","Security operations"],
    outcome:"Established a structured policy configuration and a central dashboard workflow for reviewing endpoint activity and taking action. Weekly and monthly investigation reports were used to review risk factors and track remediation.",
    relevance:"Endpoint protection is a core enterprise control. Combining prevention, detection, investigation and device control helps security teams respond to threats while maintaining visibility across managed devices.",
    evidence:["Weekly investigation report — add approved screenshot","Monthly risk trend report — add approved screenshot","Policy configuration overview — add sanitised screenshot","Technical write-up — add link"]
  },
  {
    id:"trend-email", number:"02", category:"data", label:"EMAIL & COLLABORATION SECURITY",
    icon:"✉", title:"Email & Collaboration Security",
    summary:"Introduced layered email protection and collaboration controls to improve handling of spam, malware, phishing and quarantined messages.",
    tags:["Trend Micro","Email Security","Microsoft 365"],
    why:"The existing email security workflow created repeated difficulties with legitimate messages and domain allow-listing. The organization evaluated alternatives and selected a platform that better matched its requirements.",
    objective:"Add a stronger security layer for inbound email and improve control across email and collaboration services, including OneDrive, SharePoint and Teams.",
    tools:["Trend Vision One","Advanced Spam Protection","Malware scanning","Web reputation","Virtual Analyzer","Correlated Intelligence","Microsoft 365"],
    work:["Configured Advanced Spam Protection and malware scanning policies.","Set up file blocking, web reputation, Virtual Analyzer and Correlated Intelligence policies for inbound mail.","Created spam and unwanted/phishing email categories and corresponding policies.","Configured domain and sender allow-listing using the organization's existing email domain information.","Created a leadership bypass policy based on business requirements.","Enabled an Outlook-based workflow for users to release legitimate quarantined messages where permitted."],
    skills:["Email security policy design","Phishing and spam analysis","Quarantine investigation","Microsoft 365 security","Exception and allow-list management"],
    outcome:"Added another layer of protection for inbound email and improved control over quarantine handling, trusted senders and leadership mail flows. Weekly and monthly reports supported review of quarantined and blocked messages.",
    relevance:"Email remains a major route for phishing and malware delivery. Well-designed filtering, analysis and quarantine processes reduce exposure while giving security teams a way to handle false positives.",
    evidence:["Sanitised inbound policy screenshot — add approved screenshot","Weekly quarantine report — add approved screenshot","Email security implementation notes — add link"]
  },
  {
    id:"vm-migration", number:"03", category:"infrastructure", label:"INFRASTRUCTURE MODERNISATION",
    icon:"▦", title:"Hyper-V to VMware Migration",
    summary:"Migrated virtual workloads from a Hyper-V environment to VMware after evaluating operational and feature requirements.",
    tags:["Hyper-V","VMware","Virtualisation"],
    why:"The team faced limitations and operational issues in the existing Hyper-V environment, including challenges around Linux virtual machines and workload management.",
    objective:"Move workloads to a platform that better supported the team's virtualisation, storage and operational requirements.",
    tools:["Microsoft Hyper-V","VMware platform","Vendor knowledge-base articles","OEM support"],
    work:["Reviewed workload requirements, including CPU, memory, cores and disk capacity.","Prepared target virtual machines based on application and resource needs.","Migrated virtual machines from Hyper-V to the VMware environment in stages.","Used vendor documentation and OEM support to work through migration issues.","Explored VMware management features, snapshots and virtual machine operations."],
    skills:["Virtualisation administration","Workload migration planning","Resource sizing","Linux VM troubleshooting","Vendor coordination"],
    outcome:"Moved workloads to the VMware environment and addressed key operational difficulties experienced with selected Linux VM and application build scenarios in Hyper-V.",
    relevance:"Virtualisation platforms underpin many enterprise services. Migration work requires workload understanding, capacity planning, compatibility checks and careful operational coordination.",
    evidence:["Sanitised migration plan — add link","Before/after environment diagram — add approved image","VM inventory summary — add approved screenshot"]
  },
  {
    id:"dlp-rollout", number:"04", category:"data", label:"DATA LOSS PREVENTION",
    icon:"▤", title:"Enterprise DLP Rollout",
    summary:"Rolled out endpoint and email data loss prevention controls to address an audit gap and strengthen protection of sensitive organizational information.",
    tags:["DLP","Endpoint rollout","Data protection"],
    why:"An audit identified that DLP controls were missing. The organization needed to reduce the risk of sensitive information leaving through endpoints or email without an approved business process.",
    objective:"Create controls to identify and restrict unauthorised movement of sensitive data while allowing approved business activity.",
    tools:["DLP database server","DLP application server","Endpoint DLP server","Endpoint agents","Policy and reporting console"],
    work:["Helped prepare a three-server design covering database, DLP application and endpoint DLP roles.","Worked on endpoint and email DLP policy configuration.","Created policy levels for leadership, managers and general users based on role and access requirements.","Configured policies for selected web categories and business-use cases.","Created outbound email controls for sensitive identifiers such as PAN and Aadhaar numbers and confidential company information.","Supported deployment of approximately 1,400 endpoint DLP agents and reviewed proxy enforcement settings."],
    skills:["DLP architecture fundamentals","Data classification and policy design","Endpoint deployment","Role-based controls","Email data protection","Audit remediation"],
    outcome:"Rolled out approximately 1,400 endpoint agents and introduced policy controls intended to reduce unauthorised data movement. Weekly and monthly reports were used to review rollout and policy activity.",
    relevance:"DLP helps organizations protect sensitive information across endpoints and communication channels. Successful rollout depends on policy design, user roles, endpoint coverage and careful exception handling.",
    evidence:["Sanitised DLP architecture diagram — add image","Agent deployment report — add approved screenshot","Policy matrix — add sanitised document","Monthly DLP report — add approved screenshot"]
  },
  {
    id:"guardicore", number:"05", category:"network", label:"NETWORK MICROSEGMENTATION",
    icon:"⌘", title:"Akamai Guardicore — Microsegmentation",
    summary:"Introduced east-west server traffic visibility and ringfencing policies to better understand and control communication between workloads.",
    why:"Traditional perimeter firewall visibility did not provide the required detail about server-to-server communication inside the environment. The team evaluated Guardicore through a proof of concept before implementation.",
    objective:"Map server communication, classify workloads and apply policies that restrict unwanted east-west traffic.",
    tools:["Akamai Guardicore","Windows Server","Linux","Guardicore agents","IP and hostname labels"],
    work:["Collected server IP addresses and hostnames for workload identification.","Installed Guardicore agents on Windows and Linux servers using CLI and GUI methods.","Created labels and groups for internet-facing, non-internet-facing, file, application, UAT and quality servers.","Used the dashboard maps to understand server-to-server communication.","Created ringfencing policies to restrict unwanted traffic between defined server groups.","Reviewed traffic and reporting after the agent rollout."],
    skills:["Microsegmentation concepts","East-west traffic analysis","Windows and Linux agent deployment","Workload labelling","Policy design and ringfencing"],
    outcome:"Gained visibility into east-west server traffic that was not available through perimeter firewall views alone, and established a foundation for workload-level traffic controls.",
    relevance:"Microsegmentation supports zero-trust architecture by reducing unnecessary workload communication and limiting lateral movement opportunities.",
    evidence:["Sanitised traffic map — add approved screenshot","Workload label structure — add approved screenshot","Ringfencing policy example — add sanitised screenshot","One-month traffic report — add approved report"]
  },
  {
    id:"bitlocker", number:"06", category:"endpoint", label:"ENDPOINT ENCRYPTION",
    icon:"▣", title:"Microsoft Intune — BitLocker Implementation",
    summary:"Implemented policy-based BitLocker drive encryption for managed endpoints and reviewed encryption status and recovery-key reporting.",
    why:"The organization wanted to protect endpoint data if a device or storage drive was lost, removed or accessed outside its intended system.",
    objective:"Enable centrally managed drive encryption and ensure recovery information is available through the approved management workflow.",
    tools:["Microsoft Intune","BitLocker","Device groups","Endpoint compliance and reporting"],
    work:["Created an Intune policy to enable BitLocker for targeted device groups.","Configured group-based assignment so eligible devices received the encryption policy.","Monitored early deployment issues and refined the rollout process.","Reviewed encryption status and recovery-key availability through Intune reporting.","Expanded rollout after validating that the policy was working as expected."],
    skills:["Intune policy configuration","Endpoint encryption","Group-based deployment","Deployment troubleshooting","Compliance reporting"],
    outcome:"After resolving initial deployment challenges, the rollout began working as expected. A report after approximately 50% rollout showed recovery keys available for the devices reviewed.",
    relevance:"Full-disk encryption protects data at rest and is an important endpoint security control, especially for mobile and employee devices.",
    evidence:["Sanitised Intune encryption policy — add screenshot","Encryption compliance report — add approved screenshot","Deployment notes — add link"]
  },
  {
    id:"clearpass", number:"07", category:"network", label:"NETWORK ACCESS CONTROL",
    icon:"⌁", title:"HPE ClearPass & Aruba Central Implementation",
    summary:"Centralised network device management and introduced directory-based Wi-Fi authentication with a separate restricted guest access path.",
    why:"The organization wanted stronger authentication for Wi-Fi users and a central place to manage access points and switches instead of relying on local device logins.",
    objective:"Bring supported access points and switches under Aruba Central management and use ClearPass with Active Directory for user Wi-Fi authentication.",
    tools:["HPE Aruba Central","HPE ClearPass","Access points","Network switches","Active Directory","Guest SSID"],
    work:["Integrated access points and switches with Aruba Central for central management.","Established connectivity between ClearPass and Aruba Central in the datacenter network.","Configured Wi-Fi authentication using users' Active Directory credentials.","Created a separate guest SSID with restricted access intended for internet-only use.","Validated central management and authentication behaviour across the configured locations."],
    skills:["Network access control","Centralised network management","802.1X / identity-based access concepts","Directory integration","Guest network segmentation"],
    outcome:"Enabled central visibility and management for integrated network devices, introduced AD-based Wi-Fi authentication and provided a separate restricted guest network.",
    relevance:"Identity-based network access and central management improve consistency, visibility and control across enterprise wired and wireless environments.",
    evidence:["Sanitised network topology — add image","ClearPass authentication flow — add diagram","Aruba Central device view — add approved screenshot","Guest access policy — add sanitised screenshot"]
  }
];

const projectGrid = document.getElementById("projectGrid");
const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const toast = document.getElementById("toast");

function renderProjects(filter="all"){
  const visible = projects.filter(p => filter==="all" || p.category===filter);
  document.getElementById("projectCount").textContent = String(visible.length).padStart(2,"0");
  projectGrid.innerHTML = visible.map(p => `
    <article class="project-card" tabindex="0" role="button" data-project="${p.id}" aria-label="View details for ${p.title}">
      <div class="project-card-top"><span class="project-index">PROJECT / ${p.number}</span><span class="project-category">${p.label}</span></div>
      <div class="project-icon" aria-hidden="true">${p.icon}</div>
      <h3>${p.title}</h3><p>${p.summary}</p>
      <div class="project-card-bottom"><div class="tech-tags">${p.tags.map(t=>`<span>${t}</span>`).join("")}</div><span class="view-project">EXPLORE ↗</span></div>
    </article>`).join("");
}
function detailBlock(title, content, wide=false){
  const body = Array.isArray(content) ? `<ul>${content.map(x=>`<li>${x}</li>`).join("")}</ul>` : `<p>${content}</p>`;
  return `<section class="detail-block ${wide?"detail-wide":""}"><h4>${title}</h4>${body}</section>`;
}
function openProject(id){
  const p=projects.find(x=>x.id===id); if(!p)return;
  modalContent.innerHTML=`
    <p class="modal-kicker">PROJECT / ${p.number} &nbsp; — &nbsp; ${p.label}</p>
    <h2 class="modal-title" id="modalTitle">${p.title}</h2>
    <p class="modal-summary">${p.summary}</p>
    <div class="detail-meta">${p.tags.map(t=>`<span>${t}</span>`).join("")}</div>
    <div class="detail-grid">
      ${detailBlock("01 / WHY THIS PROJECT",p.why)}
      ${detailBlock("02 / OBJECTIVE",p.objective)}
      ${detailBlock("03 / TOOLS & TECHNOLOGIES",p.tools)}
      ${detailBlock("04 / WHAT I DID",p.work,true)}
      ${detailBlock("05 / SKILLS DEVELOPED",p.skills)}
      ${detailBlock("06 / OUTCOME",p.outcome)}
      ${detailBlock("07 / REAL-WORLD RELEVANCE",p.relevance,true)}
      <section class="detail-block detail-wide"><h4>08 / EVIDENCE & PROJECT RESOURCES</h4><p>Only publish material that has been approved for public sharing. Replace these labels with real links when available.</p><div class="evidence-list">${p.evidence.map(e=>`<span class="evidence-item">${e}</span>`).join("")}</div><div class="evidence-list"><span class="evidence-item">GitHub repository — add URL</span><span class="evidence-item">Technical write-up — add URL</span><span class="evidence-item">Demo — add URL if available</span></div></section>
    </div>`;
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";document.getElementById("modalClose").focus();
}
function closeProject(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
renderProjects();

document.getElementById("projectFilters").addEventListener("click",e=>{
  const btn=e.target.closest("[data-filter]");if(!btn)return;
  document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===btn));
  renderProjects(btn.dataset.filter);
});
projectGrid.addEventListener("click",e=>{const card=e.target.closest("[data-project]");if(card)openProject(card.dataset.project);});
projectGrid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-project]")){e.preventDefault();openProject(e.target.dataset.project);}});
document.getElementById("modalClose").addEventListener("click",closeProject);
modal.addEventListener("click",e=>{if(e.target.hasAttribute("data-close-modal"))closeProject();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("open"))closeProject();});

const menuToggle=document.getElementById("menuToggle");
const siteNav=document.getElementById("siteNav");
menuToggle.addEventListener("click",()=>{
  const isOpen=siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(isOpen));
});
siteNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{siteNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));

document.querySelectorAll(".placeholder-link").forEach(link=>link.addEventListener("click",e=>{
  e.preventDefault();showToast(link.dataset.placeholder || "Add your profile link before publishing.");
}));
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2600);}

/*
  BEFORE PUBLISHING:
  1. Replace placeholder social/contact links in index.html.
  2. Add your verified GitHub, LinkedIn and email links.
  3. Add TryHackMe/lab counts and links only when you have confirmed figures.
  4. Add certifications and competitions only when you have verified details.
  5. Replace evidence placeholders only with material approved for public sharing.
*/
