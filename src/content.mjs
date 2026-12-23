// All text on the site. Dates are "YYYY-MM"; to: null means ongoing.
export const SITE = {
  name: "Yuxin Xue",
  email: "yuxin.xue@campus.tu-berlin.de",
  github: "https://github.com/dendroenydris",
  linkedin: "https://www.linkedin.com/in/yuxin-x-282b7b213/",
  // a stance in one or two sentences; projects are not mentioned here
  // two directions; the reader switches between their questions. `related` ties research projects to the fields:
  // selecting a project shows its direction and marks these words
  introResearch: {
    lead: "Yuxin Xue works on",
    related: {
      thesis: ["mechanistic interpretability", "causal inference", "knowledge representation"],
      diffscale: ["diffusion models", "inverse problems", "climate applications"],
      latentbridge: ["diffusion models", "inverse problems", "climate applications"],
      bias: ["alignment"],
      qald: ["knowledge representation"],
      ethics: ["knowledge representation", "alignment"],
    },
    directions: [
      {
        id: "generative", name: "generative modelling",
        question: "How a reliable model of the world is formed from incomplete and noisy observation.",
        fields: ["diffusion models", "inverse problems", "statistical modelling", "climate applications"],
      },
      {
        id: "interpretability", name: "interpretability",
        question: "Whether cognitive structure and intent can be discerned within a model, how they take shape, how they may be understood and refined, and how far they warrant trust.",
        fields: ["mechanistic interpretability", "causal inference", "knowledge representation", "alignment"],
      },
    ],
  },
  introWork:
    "Yuxin Xue is a full-stack AI engineer. Their practice concerns the passage of language models into use: RAG, agentic and NLP systems, built on vector databases and Azure cloud services, and carried from fine-tuning and evaluation into production.",

  // id refers to a project below, which supplies title, authors and links
  publications: [
    { year: "2026", id: "diffscale", venue: "Journal of Advances in Modeling Earth Systems", rest: " 18(3)." },
    { year: "2026", id: "bias", venue: "AI and Ethics", rest: ", accepted." },
    { year: "2024", id: "qald", venue: "Scholarly QALD Challenge, ISWC 2024", rest: "." },
  ],

  projects: [
    {
      id: "thesis", kind: "research", from: "2026-04", to: "2026-12",
      title: "Explaining Factual Knowledge Conflicts Through a Temporal Lens",
      tags: "mechanistic interpretability, causal interventions",
      what: "M.Sc. thesis",
      where: "Quality and Usability Lab, TU Berlin",
      text: "Knowledge is provisional: as the world changes, facts cease to hold while remaining true of their own time. Using knowledge correctly therefore requires knowing when it is valid. This thesis asks where in a language model’s inference conflicts between such facts arise, and how its learning history shapes which one prevails. Causal interventions on four open-weight models revealed an internal time variable largely shared across facts: exchanging it redirected 61–67% of answers in the three larger models (random subspaces: 2–5%). Yet restoring the requested time corrected few errors, which suggests that conflicts arise mainly after the time has been resolved. Fine-tuning strengthened the preference for a value at all times more readily than it bound the value to its period.",
      links: [["code", "https://github.com/dendroenydris/temporal-knowledge-conflict"]],
    },
    {
      id: "diffscale", kind: "research", from: "2024-07", to: "2025-06",
      title: "DiffScale: Continuous Downscaling and Bias Correction of Subseasonal Wind Speed Forecasts Using Diffusion Models",
      tags: "diffusion models, probabilistic forecasting",
      what: "Journal article",
      where: "Journal of Advances in Modeling Earth Systems 18(3), 2026",
      authors: "Springenberg, M., Otero, N., Xue, Y., Ma, J.",
      text: "We act locally on a future that global models describe coarsely and with uncertainty. DiffScale learns what fine-scale wind fields are likely given a coarse subseasonal forecast: one conditional diffusion model covers four spatial scales and 42 lead times, with a mean absolute error up to 13% below the operational ECMWF forecast. Xue helped build the training and sampling pipeline.",
      links: [["doi", "https://doi.org/10.1029/2025MS005282"]],
    },
    {
      id: "latentbridge", kind: "research", from: "2025-04", to: "2025-06",
      title: "LatentBridge: Cross-Scale Generative Mapping with VAE and Diffusion Models",
      tags: "latent diffusion, VAE",
      what: "Research project",
      where: "Fraunhofer HHI",
      text: "The same physical system looks different at every scale. Can the relation between scales be learned when no two observations are matched? A score-based diffusion bridge translates between resolutions in the latent space of a KL-VAE, implemented and trained by Xue. Samples were evaluated with LPIPS, MMD and Wasserstein distance.",
      links: [],
    },
    {
      id: "bias", kind: "research", from: "2025-05", to: "2025-08",
      title: "Is Prompt Engineering able to Mitigate Bias in Generated Images?",
      tags: "evaluation, text-to-image, fairness",
      what: "Journal article",
      where: "AI and Ethics, accepted 2026",
      authors: "Kurcjusz-Gzowska, M., Xue, Y., Dziegielewski, J., Kwinta, J., Piatokha, K., Solodovnyk, O., Tarasiewicz, M., Tokarska, J.",
      text: "Generated images carry assumptions about who is typical, and so do the instruments that measure them. Xue designed a study of whether prompts can correct the first, and validated the second against two human raters: CLIP was close to chance on skin tone, ethnicity and cultural setting, while a vision-language model met a threshold fixed in advance. Prompts changed who was depicted, but often replaced one default with another.",
      links: [],
    },
    {
      id: "qald", kind: "research", from: "2024-04", to: "2024-09",
      title: "Large Language Models for Scholarly Question Answering Using Hybrid Data Sources",
      tags: "RAG, knowledge graphs, QLoRA",
      what: "Preprint",
      where: "Scholarly QALD Challenge, ISWC 2024 · Honorable Mention",
      authors: "Efeoglu, S., Rauscher, N., Rubinov, E., Xue, Y., Schimmler, S.",
      text: "Some knowledge is recorded as explicit relations, some only in prose, and a question rarely says which it needs. This system collects evidence from both with SPARQL and entity linking, and a FLAN-T5 model fine-tuned with QLoRA answers from it. Fine-tuning raised METEOR from 5.81 to 57.6.",
      links: [["doi", "https://doi.org/10.13140/RG.2.2.18260.21123"], ["code", "https://github.com/nikolas-rauscher/ARDI-Scholarly-QALD"]],
    },
    {
      id: "ethics", kind: "research", from: "2022-03", to: "2022-05",
      title: "Formal Normative Reasoning with Answer-Set Programming",
      tags: "formal ethics, logic programming",
      what: "B.Sc. project",
      where: "Sorbonne University, Paris",
      text: "People can agree on the facts of a case and still disagree about what is right. Formalising their principles shows where the disagreement lies. Scenarios with explicit causal trees and deontological and consequentialist principles are written as answer-set programs, so one case can be judged under each. A graphical interface lets non-experts inspect and edit the assumptions.",
      links: [],
    },
    {
      id: "extract", kind: "engineering", from: "2026-03", to: "2026-10",
      title: "Javis: Commitment Extraction with LLM Judges and Human Review",
      tags: "information extraction, LLM-as-judge, knowledge graphs",
      what: "Production system · Qenergy",
      text: "A commitment that cannot be traced is hard to hold anyone to. Javis turns environmental assessments and permits into a register of commitments: an LLM extracts each measure with a quotation located on the source page, LLM judges check the record against it, and a knowledge graph links it to the responsible party. About 40 project developers review the results; their corrections were used to fix recurring errors.",
      links: [],
    },
    {
      id: "docqa", kind: "engineering", from: "2025-08", to: "2026-01",
      title: "Enterprise RAG Assistant with Sentence-Level Citations",
      tags: "RAG, hybrid retrieval, grounding",
      what: "Production system · Qenergy",
      text: "An answer that shows its evidence can be judged; one that does not can only be believed. This assistant serves a 23-person management team: it searches recurring regional reports with hybrid sparse–dense retrieval, cites a source for each sentence, and removes statements without a supporting passage.",
      links: [],
    },
    {
      id: "accesswright", kind: "engineering", from: "2026-10", to: "2026-12",
      title: "AccessWright: Verified LLM Repair Agent",
      tags: "coding agents, verification",
      what: "Open source",
      text: "A test can be passed without the problem being solved: an accessibility checker also falls silent when the faulty element is deleted. AccessWright repairs React and Next.js code with codemods and LLM patches, and an independent verifier keeps a patch only if the finding is gone, no content is lost, and build and tests show no new failure. It correctly repaired 84 of 97 seeded defects, against 68 of 92 for a baseline that only suggests fixes.",
      links: [["code", "https://github.com/dendroenydris/accesswright"]],
    },
    {
      id: "devops", kind: "engineering", from: "2024-11", to: "2025-11",
      title: "RAG-Based Sandboxed Repository Agent",
      tags: "LLM agents, RAG, sandboxing",
      what: "Open source",
      text: "The more an agent can do on its own, the more its limits need to be visible to the people it acts for. This one plans a workflow from a plain-language request and the repository’s own context, waits for the user to review the plan, then runs it in Docker sandboxes with a bounded set of actions and reports on every step.",
      links: [["code", "https://github.com/dendroenydris/git-agent"]],
    },
    {
      id: "compress", kind: "engineering", from: "2025-04", to: "2026-04",
      title: "Model Compression and Deployment Platform",
      tags: "quantisation, distillation, MLOps",
      what: "Personal project",
      text: "How much of a model can be removed before it becomes a different model? This platform prunes and quantises language and diffusion models, distils diffusion models into few-step students, tests each result against the original, and exports it to ONNX or TorchScript.",
      links: [],
    },
  ],

  cv: [
    { from: "2025-08", to: "2026-12", role: "AI Engineer (working student)", org: "Qenergy" },
    { from: "2024-07", to: "2025-06", role: "Research Assistant, generative modelling", org: "Fraunhofer HHI" },
    { from: "2024-04", to: "2024-06", role: "Research Assistant, explainability", org: "DAI-Lab, TU Berlin" },
    { from: "2023-04", to: "2023-07", label: "Summer 2023", role: "Teaching Assistant, Reinforcement Learning", org: "ESIEE Paris" },
    { from: "2023-10", to: "2026-12", edu: true, role: "M.Sc. Computer Science", org: "TU Berlin" },
    { from: "2019-09", to: "2023-07", edu: true, role: "B.Sc. Computer Science and Mathematics", org: "Sorbonne University, Paris" },
  ],
};
