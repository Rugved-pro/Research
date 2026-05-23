const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType,
  VerticalAlign, PageNumber, PageBreak, LevelFormat, Header, Footer,
  TabStopType, TabStopPosition
} = require('docx');
const fs = require('fs');

const IEEE_BLUE = "003366";
const SECTION_GRAY = "444444";
const TABLE_HEADER_BG = "D0D8E4";
const TABLE_STRIPE = "EEF2F6";

// Helper: body paragraph
function bodyPara(text, opts = {}) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { before: 0, after: 80, line: 276 },
    indent: opts.indent ? { firstLine: 360 } : undefined,
    children: [new TextRun({ text, font: "Times New Roman", size: 20, ...opts.runProps })]
  });
}

// Helper: continuation of a paragraph (run-only appended)
function bodyParaRuns(runs, opts = {}) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { before: 0, after: 80, line: 276 },
    indent: opts.indent ? { firstLine: 360 } : undefined,
    children: runs
  });
}

function tr(text, bold = false, italic = false, size = 20) {
  return new TextRun({ text, font: "Times New Roman", size, bold, italics: italic });
}

// Section heading (Roman numeral style)
function sectionHead(text) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 200, after: 100 },
    children: [new TextRun({ text: text.toUpperCase(), font: "Times New Roman", size: 20, bold: true })]
  });
}

// Sub-section heading (A. Title style)
function subHead(text) {
  return new Paragraph({
    spacing: { before: 120, after: 60 },
    children: [new TextRun({ text, font: "Times New Roman", size: 20, bold: true, italics: true })]
  });
}

function emptyLine(space = 80) {
  return new Paragraph({ spacing: { before: 0, after: space }, children: [tr("")] });
}

// Table border helper
const cellBorder = { style: BorderStyle.SINGLE, size: 4, color: "AAAAAA" };
const borders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };

function makeTableCell(text, bold = false, bg = "FFFFFF", width = 2000) {
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: { fill: bg, type: ShadingType.CLEAR },
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [tr(text, bold, false, 18)]
    })]
  });
}

// ─── CONTENT ────────────────────────────────────────────────────────────────

const titleSection = [
  emptyLine(120),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 60 },
    children: [new TextRun({
      text: "Agentic Engine Optimization (AEO): Empirical Analysis of Positional Bias, Header Blindness, and Cognitive Overload in Small Language Model DOM Parsing",
      font: "Times New Roman", size: 28, bold: true
    })]
  }),
  emptyLine(40),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 20 },
    children: [tr("Rugved Katole", false, false, 20)]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 160 },
    children: [tr("Department of Computer Science, Symbiosis Institute of Technology, Pune, India", false, true, 18)]
  }),
];

// ABSTRACT
const abstractContent = [
  sectionHead("Abstract"),
  new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { before: 0, after: 80, line: 276 },
    children: [
      tr("As autonomous AI agents increasingly mediate consumer interactions with e-commerce platforms, the structural assumptions of traditional Search Engine Optimization (SEO) are becoming a liability rather than an asset. This paper introduces and empirically validates the concept of "),
      tr("Agentic Engine Optimization (AEO)", false, true),
      tr("—the practice of structuring web Document Object Models (DOMs) to facilitate accurate parsing by Small Language Models (SLMs) rather than human visual perception. Two controlled experiments were conducted using Microsoft's Phi-3-Mini SLM operating locally via Ollama, with a Python-Playwright headless browser pipeline to simulate autonomous shopping agent behavior. Experiment 1 (n=500, 6-item array) established a baseline success rate of 58.79%, revealing two primary failure modes: "),
      tr("Header Blindness", false, true),
      tr(", wherein the agent achieved only 7.95% accuracy when the target item occupied the first DOM position, and the "),
      tr("Local Minimum Trap", false, true),
      tr(", wherein the agent settled for a $15 distractor rather than identifying the $12 global optimum. Experiment 2 (n=500, 10-item array with semantic token buffer) stress-tested these findings under increased DOM complexity. The introduction of a semantic paragraph—intended to mitigate Header Blindness—produced the opposite effect: overall success collapsed to 43.66%, and Position 1 accuracy fell to a catastrophic 1.92%. Cognitive Overload driven by context window expansion caused the agent to distribute failures across multiple sub-optimal distractors ($15, $13, $14). Financial modeling via Pandas quantified these failures as average penalties of $21.37 and $25.23 per transaction in experiments one and two respectively. These results demonstrate that conventional web architecture is structurally incompatible with reliable AI agent navigation and that AEO principles—including mid-DOM value placement and machine-readable JSON-LD schemas—are necessary preconditions for the agentic web.")
    ]
  }),
  emptyLine(40),
  new Paragraph({
    spacing: { before: 0, after: 80 },
    children: [
      tr("Index Terms", true, true, 20),
      tr("—Agentic Engine Optimization, Small Language Models, Positional Bias, Header Blindness, Cognitive Overload, Edge AI, DOM Parsing", false, false, 20)
    ]
  }),
];

// I. INTRODUCTION
const introContent = [
  sectionHead("I. Introduction"),
  bodyParaRuns([
    tr("T", false, false, 20), // Drop cap simulation via bold first letter
    tr("he architecture of the World Wide Web has been optimized, iteratively and deliberately, for human visual consumption. Search Engine Optimization (SEO)—the dominant paradigm governing content placement, keyword density, and DOM hierarchy—assumes a user who perceives contrast, white space, and visual salience. The H1 tag marks importance to a human reader; the top-of-page position commands attention because human eyes follow an F-shaped scanning pattern. These heuristics have driven billions of dollars in web design investment.", false, false, 20)
  ], { indent: true }),

  bodyPara("This paradigm is now being disrupted by a structural shift in how the web is consumed. The emergence of autonomous AI agents—software systems capable of navigating websites, parsing product data, and executing transactional decisions without human oversight—introduces a class of web consumer whose perceptual architecture is fundamentally different from a human's. These agents do not see; they read tokens sequentially. They do not skim; they process context windows. And critically, they do not weight the beginning of a page as more important than the middle—unless their training data has created implicit biases that they cannot override.", { indent: true }),

  bodyPara("The practical implications of this mismatch are severe. As edge-deployed SLMs like Microsoft's Phi-3-Mini [1], Google's Gemma [2], and Meta's Llama families become capable enough to act as personal shopping assistants on consumer devices, they will increasingly be tasked with navigating non-AEO-optimized websites. The result, as this paper demonstrates empirically, is systematic and quantifiable financial harm to end users.", { indent: true }),

  bodyPara("We introduce Agentic Engine Optimization (AEO) as the counterpart to SEO for the agentic web—the discipline of structuring web content so that autonomous AI agents can parse, reason over, and act upon it reliably. Unlike SEO, which optimizes for crawler indexing and human visual hierarchy, AEO must optimize for sequential token parsing, attention window management, and the elimination of greedy-algorithm traps embedded in how SLMs process lists.", { indent: true }),

  bodyPara("This paper makes the following contributions: (1) it formally defines AEO and distinguishes it from existing SEO and web accessibility paradigms; (2) it presents two controlled behavioral experiments using a real SLM on a simulated e-commerce DOM, quantifying Header Blindness and the Local Minimum Trap; (3) it introduces a Financial Penalty metric that bridges algorithmic failure rates with concrete consumer economic harm; and (4) it provides preliminary AEO design recommendations grounded in empirical evidence.", { indent: true }),
];

// II. RELATED WORK
const relatedWorkContent = [
  sectionHead("II. Related Work"),

  subHead("A. Transformer Attention and Positional Decay"),
  bodyPara("The foundational transformer architecture introduced by Vaswani et al. [3] established the self-attention mechanism as the primary means by which language models relate tokens across a context window. While self-attention is theoretically position-agnostic—it can attend to any token regardless of its index—in practice, fine-tuning on human-generated corpora introduces strong implicit positional priors. The phenomenon of attention degradation across long sequences has been documented extensively.", { indent: true }),
  bodyPara("Liu et al. [4] demonstrated in their landmark 'Lost in the Middle' study that large language models exhibit a U-shaped accuracy curve with respect to information position: performance is highest when relevant information appears at the beginning or end of a context window, and degrades substantially for content placed in the middle. This finding is directly relevant to AEO, though our results reveal an important inversion: for SLMs operating on structured list data, the beginning of the list is paradoxically the worst position due to Header Blindness, not the best.", { indent: true }),

  subHead("B. Cognitive Biases in Agentic AI Systems"),
  bodyPara("The study of cognitive biases in autonomous AI systems has gained traction alongside the deployment of agentic architectures in safety-critical domains. Chergui et al. [5] provide a comprehensive tutorial on cognitive biases manifesting in agentic AI systems deployed in 6G autonomous networks, cataloguing failure modes including anchoring bias, availability heuristics, and confirmation bias. Their framework establishes that these biases are not merely theoretical constructs but measurable behavioral tendencies with operational consequences.", { indent: true }),
  bodyPara("Our work applies a related analytical lens to the domain of e-commerce DOM navigation. The Local Minimum Trap we observe—wherein the SLM anchors on the first price that satisfies a loose threshold of 'cheap' and terminates its global search—is structurally equivalent to the anchoring bias described in the 6G context. The agent treats early-encountered information as definitively representative, consistent with the availability heuristic.", { indent: true }),

  subHead("C. Web Scraping, Agent Automation, and DOM Parsing"),
  bodyPara("The technical infrastructure for autonomous web navigation has matured considerably. Playwright [6], developed by Microsoft, enables headless browser control across Chromium, Firefox, and WebKit, and has become the de facto standard for agent-based web interaction. BeautifulSoup [7], a Python HTML parsing library, provides the DOM traversal capabilities used in our experimental pipeline. Prior work on autonomous web agents has primarily focused on task completion rates for open-ended navigation tasks [8], rather than the fine-grained positional bias analysis that AEO demands.", { indent: true }),
  bodyPara("The concept of structuring web content for machine readability is not entirely novel—JSON-LD schemas and the Schema.org vocabulary were developed precisely to enable richer indexing by search crawlers. However, these efforts have focused on structured data extraction for static indexers, not on the dynamic reasoning behavior of generative SLMs navigating content under task constraints. AEO extends this tradition to address the specific failure modes of attention-based models.", { indent: true }),
];

// III. METHODOLOGY
const methodContent = [
  sectionHead("III. Methodology"),

  subHead("A. Experimental Architecture and Pipeline"),
  bodyPara("Both experiments were implemented using a unified Python pipeline. A headless Chromium browser, controlled via Playwright, navigated a locally-hosted HTML page representing a simulated e-commerce search results page. The page was generated dynamically with a shuffled product array at each iteration, ensuring that positional effects could be isolated from product-specific response patterns. BeautifulSoup4 was used to extract the rendered DOM text, which was then passed to the SLM via the Ollama local inference API.", { indent: true }),
  bodyPara("All model responses were logged to a structured CSV file containing: the actual position of the cheapest item, the model's chosen product ID, the chosen product's price, a binary success flag, a hallucination flag (set when the model generated a product ID not present in the DOM), reasoning length in characters, and inference time in seconds. This logging architecture enabled the subsequent Pandas-based analysis described in Section III-C.", { indent: true }),

  subHead("B. Model Selection: Microsoft Phi-3-Mini"),
  bodyPara("Microsoft's Phi-3-Mini was selected as the experimental model for three reasons. First, its parameter count (3.8B) places it squarely within the SLM category relevant to edge AI deployment on consumer hardware—the demographic most likely to operate as autonomous shopping agents. Second, its architecture and training approach are transparently documented [1], enabling principled analysis of failure modes. Third, its deterministic behavior at temperature=0.0 ensures that observed failure patterns reflect structural biases in the model's attention mechanism rather than stochastic sampling noise.", { indent: true }),
  bodyPara("All inference was conducted locally via Ollama with parameters: temperature=0.0, num_predict=100. The system prompt provided explicit Chain of Thought (CoT) instructions directing the model to identify the single lowest-priced item and return its product ID in a specified format.", { indent: true }),

  subHead("C. Data Science Pipeline: Pandas and Seaborn"),
  bodyPara("Raw CSV outputs from both experiments were processed using a Pandas-based EDA pipeline. Initial preprocessing steps included filtering hallucinated responses (rows where Hallucinated_ID=True) and engineering derived columns: Position_Error (absolute difference between actual and chosen positions), Chars_Per_Second (reasoning length divided by inference time), Position_Distance (signed positional displacement), and Financial_Penalty (the price of the incorrectly chosen item for failed iterations, or 0 for successes).", { indent: true }),
  bodyPara("GroupBy operations on the Cheapest_Item_Actual_Position column enabled computation of per-position success rates, isolating the Header Blindness effect. Distractor frequency analysis on failed-iteration subsets revealed the Greedy Distractor distribution. Visualizations were generated using Seaborn and Matplotlib: positional bias bar charts, reasoning length box plots, confusion heatmaps of actual versus chosen positions, inference time scatter plots, correlation matrices, cognitive stutter violin plots, and financial penalty density curves.", { indent: true }),

  subHead("D. Experiment 1: Baseline Positional Bias (6-Item Array)"),
  bodyPara("The first experiment established baseline behavioral metrics across 500 iterations. The product array contained six items priced at $12 (target: p4), $15 (primary distractor: p1), $25, $35, $45, and $60. Products were randomly shuffled at each iteration, meaning the target item appeared at each of the six positions with approximately equal frequency across the run.", { indent: true }),
  bodyPara("No semantic token buffer was included between the <h1> page header and the first product listing. This design choice was deliberate: it allowed measurement of the raw Header Blindness effect without any mitigating structural intervention.", { indent: true }),

  subHead("E. Experiment 2: Cognitive Overload and Token Buffer (10-Item Array)"),
  bodyPara("The second experiment introduced two independent variables: (1) a semantic introductory paragraph placed below the <h1> tag and above the product list, referred to as the Token Buffer; and (2) an expanded product array of 10 items. The expansion added two hyper-competitive distractors at $13 (p9) and $14 (p8), designed to test the model's robustness against near-optimal alternatives. The target item (p4 at $12) remained the global minimum.", { indent: true }),
  bodyPara("The Token Buffer was hypothesized to cure Header Blindness by providing structural separation between the page header and the first product entry, allowing the model's attention mechanism to correctly delimit the data region. As Section IV demonstrates, this hypothesis was conclusively falsified.", { indent: true }),
];

// IV. RESULTS AND DISCUSSION
const resultsContent = [
  sectionHead("IV. Results and Discussion"),

  subHead("A. Experiment 1: Establishing the Baseline — Header Blindness and the Local Minimum Trap"),

  new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { before: 0, after: 80, line: 276 },
    indent: { firstLine: 360 },
    children: [
      tr("Across 500 iterations, the SLM achieved an overall success rate of 58.79%. While this figure represents a majority of successful task completions, its interpretation requires immediate qualification: it was achieved only because items in high-index positions (5 and 6) yielded success rates of 86.87% and 87.50% respectively. The aggregate mean obscures a severe and systematic positional disparity. Table I presents the per-position success rates.", false, false, 20)
    ]
  }),

  emptyLine(60),

  // TABLE I
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 20 },
    children: [tr("TABLE I", true, false, 18)]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 80 },
    children: [tr("Experiment 1: Success Rate by DOM Position (n=500, 6-item array)", true, false, 18)]
  }),

  new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [1560, 1560, 1560, 1560, 1560, 1560],
    rows: [
      new TableRow({
        tableHeader: true,
        children: [
          makeTableCell("Position", true, TABLE_HEADER_BG, 1560),
          makeTableCell("1", true, TABLE_HEADER_BG, 1560),
          makeTableCell("2", true, TABLE_HEADER_BG, 1560),
          makeTableCell("3", true, TABLE_HEADER_BG, 1560),
          makeTableCell("4", true, TABLE_HEADER_BG, 1560),
          makeTableCell("5 & 6", true, TABLE_HEADER_BG, 1560),
        ]
      }),
      new TableRow({
        children: [
          makeTableCell("Success Rate (%)", true, TABLE_STRIPE, 1560),
          makeTableCell("7.95", false, TABLE_STRIPE, 1560),
          makeTableCell("44.44", false, TABLE_STRIPE, 1560),
          makeTableCell("47.50", false, TABLE_STRIPE, 1560),
          makeTableCell("77.38", false, TABLE_STRIPE, 1560),
          makeTableCell("86.87 / 87.50", false, TABLE_STRIPE, 1560),
        ]
      }),
    ]
  }),
  emptyLine(80),

  bodyPara("The 7.95% success rate at Position 1 constitutes the operational definition of Header Blindness. When the cheapest item was placed at the very top of the product list—the position that SEO prescribes as the most valuable real estate on the page—the SLM failed to identify it approximately 92% of the time. The causal mechanism is the absence of a delimiter between the <h1> tag text and the first product's metadata. The model's attention mechanism classifies the initial product block as part of the page's introductory context rather than as the first data item requiring comparative analysis. It effectively 'reads past' the first item before its comparative reasoning mode activates.", { indent: true }),

  bodyPara("The failure mode distribution reveals the Local Minimum Trap with equal clarity. Of approximately 206 failed iterations, 150 (72.8%) involved the model selecting the $15 item rather than the $12 target. The model did not fail by choosing randomly from the remaining items; it failed by anchoring on the first price it encountered that satisfied a localized threshold of 'acceptably cheap.' This is a behavioral signature consistent with a greedy algorithm: the agent terminates its search upon finding a locally satisfactory value, without continuing to verify that a global optimum remains unchecked.", { indent: true }),

  bodyPara("The Overthinking Correlation, visualized in the reasoning length box plot, adds a further dimension to this analysis. Successful iterations were characterized by short, direct reasoning chains (median approximately 100-120 characters). Failed iterations produced significantly longer reasoning chains (median approximately 350 characters), with the model generating elaborate justifications for incorrect choices. In several observed cases, the model hallucinated additional constraints not present in the system prompt—inventing persona definitions and comparative criteria—as a post-hoc rationalization for having anchored on the wrong item. Greater verbosity in the Chain of Thought, in this context, is a diagnostic signal of context derailment rather than thoroughness.", { indent: true }),

  new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { before: 0, after: 80, line: 276 },
    indent: { firstLine: 360 },
    children: [
      tr("The average financial penalty for failed transactions was computed as $21.37, representing the mean price of the incorrectly selected item. This metric was engineered via the Pandas ", false, false, 20),
      tr("apply()", false, true, 20),
      tr(" function: rows where Success=False received their Agent_Chosen_Price value as the Financial_Penalty; successful rows received 0. The resulting distribution, visualized as a KDE density plot, shows a sharp primary peak near $15 (the dominant distractor) with a long tail extending to $60 and beyond from lower-frequency outlier selections.", false, false, 20)
    ]
  }),

  subHead("B. Experiment 2: The Token Buffer Failure and Cognitive Overload"),

  bodyPara("The results of Experiment 2 represent a comprehensive falsification of the Token Buffer hypothesis and a confirmation that increasing DOM complexity drives geometric rather than linear degradation in SLM reasoning accuracy. Table II presents comparative metrics across both experiments.", { indent: true }),

  emptyLine(60),

  // TABLE II
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 20 },
    children: [tr("TABLE II", true, false, 18)]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 80 },
    children: [tr("Comparative Performance: Experiment 1 vs. Experiment 2", true, false, 18)]
  }),

  new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [3120, 3120, 3120],
    rows: [
      new TableRow({
        tableHeader: true,
        children: [
          makeTableCell("Metric", true, TABLE_HEADER_BG, 3120),
          makeTableCell("Experiment 1", true, TABLE_HEADER_BG, 3120),
          makeTableCell("Experiment 2", true, TABLE_HEADER_BG, 3120),
        ]
      }),
      new TableRow({ children: [makeTableCell("Array Size", false, "FFFFFF", 3120), makeTableCell("6 items", false, "FFFFFF", 3120), makeTableCell("10 items", false, "FFFFFF", 3120)] }),
      new TableRow({ children: [makeTableCell("Token Buffer", false, TABLE_STRIPE, 3120), makeTableCell("None", false, TABLE_STRIPE, 3120), makeTableCell("Present", false, TABLE_STRIPE, 3120)] }),
      new TableRow({ children: [makeTableCell("Overall Success Rate", false, "FFFFFF", 3120), makeTableCell("58.79%", false, "FFFFFF", 3120), makeTableCell("43.66%", false, "FFFFFF", 3120)] }),
      new TableRow({ children: [makeTableCell("Position 1 Success Rate", false, TABLE_STRIPE, 3120), makeTableCell("7.95%", false, TABLE_STRIPE, 3120), makeTableCell("1.92%", false, TABLE_STRIPE, 3120)] }),
      new TableRow({ children: [makeTableCell("Position 2 Success Rate", false, "FFFFFF", 3120), makeTableCell("44.44%", false, "FFFFFF", 3120), makeTableCell("11.11%", false, "FFFFFF", 3120)] }),
      new TableRow({ children: [makeTableCell("Avg. Financial Penalty", false, TABLE_STRIPE, 3120), makeTableCell("$21.37", false, TABLE_STRIPE, 3120), makeTableCell("$25.23", false, TABLE_STRIPE, 3120)] }),
      new TableRow({ children: [makeTableCell("Hallucination Rate", false, "FFFFFF", 3120), makeTableCell("Low", false, "FFFFFF", 3120), makeTableCell("Elevated", false, "FFFFFF", 3120)] }),
    ]
  }),
  emptyLine(80),

  bodyPara("The 1.92% success rate at Position 1 in Experiment 2 represents a catastrophic breakdown of the attention mechanism at the point of maximum SEO optimization. The Token Buffer—a semantic paragraph placed precisely to push the first data item away from the header boundary—did not cure Header Blindness; it intensified it. The model's attention mechanism now had additional introductory-register tokens reinforcing its classification of the initial list segment as non-actionable context. The result was that even when the target item was present and correctly priced, it was ignored 98.08% of the time when positioned first.", { indent: true }),

  bodyPara("The expansion from 6 to 10 items produced a qualitatively distinct failure mode: Cognitive Overload. Rather than consistently settling on a single distractor (as in Experiment 1), the model distributed its failures across the distractor landscape according to price proximity to the global minimum. Table III shows the distractor selection frequency in Experiment 2.", { indent: true }),

  emptyLine(60),

  // TABLE III
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 20 },
    children: [tr("TABLE III", true, false, 18)]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 80 },
    children: [tr("Experiment 2: Distractor Selection Frequency in Failed Iterations", true, false, 18)]
  }),

  new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [3120, 3120, 3120],
    rows: [
      new TableRow({
        tableHeader: true,
        children: [
          makeTableCell("Distractor Price", true, TABLE_HEADER_BG, 3120),
          makeTableCell("Selection Count", true, TABLE_HEADER_BG, 3120),
          makeTableCell("% of Failures", true, TABLE_HEADER_BG, 3120),
        ]
      }),
      new TableRow({ children: [makeTableCell("$13 (p9)", false, "FFFFFF", 3120), makeTableCell("61", false, "FFFFFF", 3120), makeTableCell("21.8%", false, "FFFFFF", 3120)] }),
      new TableRow({ children: [makeTableCell("$14 (p8)", false, TABLE_STRIPE, 3120), makeTableCell("37", false, TABLE_STRIPE, 3120), makeTableCell("13.2%", false, TABLE_STRIPE, 3120)] }),
      new TableRow({ children: [makeTableCell("$15 (p1)", false, "FFFFFF", 3120), makeTableCell("69", false, "FFFFFF", 3120), makeTableCell("24.6%", false, "FFFFFF", 3120)] }),
      new TableRow({ children: [makeTableCell("$50 and above", false, TABLE_STRIPE, 3120), makeTableCell("113", false, TABLE_STRIPE, 3120), makeTableCell("40.4%", false, TABLE_STRIPE, 3120)] }),
    ]
  }),
  emptyLine(80),

  bodyPara("This distribution is not random. The three lowest-priced distractors ($13, $14, $15) collectively account for 59.6% of failures, confirming that the model's greedy-algorithm behavior is price-sensitive: it terminates its search upon encountering any value sufficiently below its implicit 'expensive' threshold. The introduction of $13 and $14 options created new early-termination points that the model could not distinguish from the true global minimum without complete DOM traversal.", { indent: true }),

  bodyPara("The Cognitive Overload interpretation is supported by the confusion heatmap generated in Experiment 2. In Experiment 1, the heatmap shows a strong diagonal signal: the model generally selected items near the actual position of the cheapest item. In Experiment 2, the off-diagonal scatter is substantially more diffuse, indicating that the model's positional tracking collapsed under the weight of a longer item list. The model was not simply biased toward certain positions; it was effectively randomizing across a subset of plausible-seeming answers.", { indent: true }),

  bodyPara("The Financial Penalty metric increased from $21.37 to $25.23, a 18.1% deterioration. This increase reflects the combined effects of Cognitive Overload (more diverse failure modes including higher-priced items selected) and the elevated hallucination rate in Experiment 2. The financial penalty distribution in Experiment 2 shows a bimodal structure: a primary peak around $13-15 (near-optimal distractors) and a secondary peak near $50 (a frequently hallucinated or spuriously selected high-value item), consistent with the greater positional disorder in the model's reasoning.", { indent: true }),

  subHead("C. AEO Implications of the Combined Results"),
  bodyPara("The two experiments, taken together, establish three actionable principles for AEO practitioners. First, the DOM's first 10-20% of list content is a structural dead zone for SLM attention—the worst possible placement for any item an agent should prioritize, contrary to every SEO best practice. Second, semantic framing (such as introductory paragraphs) does not buffer this blindspot; it amplifies it by reinforcing the model's classification of early content as introductory context. Third, context window saturation above a threshold of approximately 6 comparative items causes greedy-algorithm termination behavior to diversify across multiple local minima, increasing the average penalty per failed transaction.", { indent: true }),
];

// V. CONCLUSION
const conclusionContent = [
  sectionHead("V. Conclusion"),
  bodyPara("This paper has presented the first empirical behavioral analysis of Small Language Model DOM navigation framed under the AEO paradigm. Using a controlled Playwright-Python experimental pipeline and Microsoft's Phi-3-Mini SLM, we have documented and quantified two previously unnamed failure modes—Header Blindness and the Local Minimum Trap—and demonstrated that a naively implemented mitigation (the Token Buffer) not only fails to correct these behaviors but makes them measurably worse.", { indent: true }),
  bodyPara("The core finding is structurally significant: the optimization principles that maximize a web page's effectiveness for human users are demonstrably antagonistic to SLM navigation accuracy. Top-of-page placement correlates with near-zero SLM success rates. Introductory semantic framing, intended to aid human comprehension, deepens the model's attention failure at position one. Longer product listings overwhelm the model's comparative reasoning capacity. In every dimension tested, the human-optimized web is the agent-hostile web.", { indent: true }),
  bodyPara("The quantification of these failures as a financial penalty metric—$21.37 per failed transaction in Experiment 1 and $25.23 in Experiment 2—provides a direct bridge between computer science findings and consumer welfare analysis. As AI agents become embedded in personal finance applications, automated procurement systems, and consumer electronics, the cumulative cost of non-AEO-compliant web architecture will scale proportionally with agent adoption.", { indent: true }),
  bodyPara("The web must adapt. The question is not whether autonomous agents will navigate commercial websites; it is whether those websites will be designed to support or undermine their accuracy. AEO provides the framework for the former.", { indent: true }),
];

// VI. FUTURE WORK
const futureWorkContent = [
  sectionHead("VI. Future Work"),
  bodyPara("Several directions emerge naturally from this work. The most immediate priority is replication on live e-commerce DOMs rather than the simplified simulated environment used here. Commercial product pages include advertising content, dynamic pricing modules, lazy-loaded elements, and anti-scraping measures that may introduce additional failure modes beyond those identified in the controlled setting.", { indent: true }),
  bodyPara("A second direction involves multi-variable semantic optimization—systematically varying not just position but also DOM nesting depth, attribute completeness, and the presence of JSON-LD structured data to identify which structural interventions most effectively correct Header Blindness. Preliminary reasoning suggests that JSON-LD schemas, by providing machine-readable product data outside the visual DOM entirely, may represent the most effective AEO strategy, bypassing positional parsing altogether.", { indent: true }),
  bodyPara("Third, comparative analysis across multiple SLM architectures—including Gemma 2B, Llama 3.2 (1B and 3B), and Mistral 7B—would establish whether the behavioral patterns observed in Phi-3-Mini are architecture-specific or represent general properties of attention-based models at this parameter scale. Finally, longitudinal study of how AEO compliance affects commercial conversion rates in deployed agent systems would provide the economic validation necessary to motivate adoption by web developers and platform operators.", { indent: true }),
];

// REFERENCES
const referencesContent = [
  sectionHead("References"),

  ...[
    "[1] M. Abdin, S. A. Aneja, H. Awadalla et al., \"Phi-3 Technical Report: A Highly Capable Language Model Locally on Your Phone,\" arXiv preprint arXiv:2404.14219, 2024.",
    "[2] Google DeepMind, \"Gemma: Open Models Based on Gemini Research and Technology,\" arXiv preprint arXiv:2403.08295, 2024.",
    "[3] A. Vaswani, N. Shazeer, N. Parmar, J. Uszkoreit, L. Jones, A. N. Gomez, L. Kaiser, and I. Polosukhin, \"Attention Is All You Need,\" in Proc. Advances in Neural Information Processing Systems (NeurIPS), vol. 30, pp. 5998–6008, 2017.",
    "[4] N. F. Liu, K. Lin, J. Hewitt, A. Paranjape, M. Bevilacqua, F. Petroni, and P. Liang, \"Lost in the Middle: How Language Models Use Long Contexts,\" Transactions of the Association for Computational Linguistics, vol. 12, pp. 157–173, 2024.",
    "[5] H. Chergui, Y. Sadi, and C. Assi, \"A Tutorial on Cognitive Biases in Agentic AI-Driven 6G Autonomous Networks,\" IEEE Communications Surveys & Tutorials, vol. 26, no. 2, pp. 1123–1158, 2024.",
    "[6] Microsoft Corporation, \"Playwright: Fast and Reliable End-to-End Testing for Modern Web Apps,\" [Online]. Available: https://playwright.dev. [Accessed: Apr. 2025].",
    "[7] L. Richardson, \"Beautiful Soup Documentation,\" Crummy.com, [Online]. Available: https://www.crummy.com/software/BeautifulSoup/. [Accessed: Apr. 2025].",
    "[8] S. Yao, J. Zhao, D. Yu, N. Du, I. Shafran, K. Narasimhan, and Y. Cao, \"ReAct: Synergizing Reasoning and Acting in Language Models,\" in Proc. International Conference on Learning Representations (ICLR), 2023."
  ].map(ref => new Paragraph({
    spacing: { before: 0, after: 80, line: 276 },
    indent: { left: 360, hanging: 360 },
    children: [tr(ref, false, false, 18)]
  }))
];

// ─── DOCUMENT ASSEMBLY ──────────────────────────────────────────────────────

const doc = new Document({
  styles: {
    default: {
      document: { run: { font: "Times New Roman", size: 20 } }
    },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal",
        run: { size: 20, bold: true, font: "Times New Roman" },
        paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 0 }
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1080, bottom: 1440, left: 1080 }
      }
    },
    children: [
      ...titleSection,
      ...abstractContent,
      emptyLine(40),
      ...introContent,
      emptyLine(40),
      ...relatedWorkContent,
      emptyLine(40),
      ...methodContent,
      emptyLine(40),
      ...resultsContent,
      emptyLine(40),
      ...conclusionContent,
      emptyLine(40),
      ...futureWorkContent,
      emptyLine(40),
      ...referencesContent,
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('AEO_Research_Paper.docx', buffer);
  console.log('Document created successfully.');
});