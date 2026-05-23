Experiment 02: Deep Dive into Positional Bias, Cognitive Overload, and the "Token Buffer" Failure in SLMs
1. Abstract & Objective
The objective of this secondary experiment was to rigorously stress-test the Small Language Model (SLM) by increasing the Document Object Model (DOM) complexity. The product array was expanded from 6 to 10 items to measure the impact of context window expansion on mathematical reasoning. Additionally, a "Token Buffer" (a semantic introductory paragraph) was injected before the product list to test if separating the header from the first product would cure the "Header Blindness" discovered in Experiment 1.

2. Experimental Setup
Agent Engine: Local inference via Ollama.

Model: phi3 (Parameters: temperature: 0.0, num_predict: 100).

Environment: Python, Playwright (Headless Chromium), BeautifulSoup4.

Task: Identify the absolute lowest-priced item (p4, $12) among 10 randomly shuffled products.

Distractors Added: To test the "Greedy Algorithm" bias, two new hyper-competitive distractors were introduced: p9 ($13) and p8 ($14).

Iterations: 500 runs to ensure statistical significance and smooth out probabilistic noise.

3. Key Findings & Behavioral Anomalies
Finding 1: The Token Buffer Failed (Absolute Header Blindness)
To mitigate the Header Blindness observed in Experiment 1, a semantic paragraph was injected below the <h1> tag to act as a spatial buffer. The data proves this intervention failed catastrophically.

The Data: When the cheapest item (p4) was placed at absolute Position 1, the AI achieved a mathematically abysmal 1.92% success rate. Even at Position 2, the success rate only marginally recovered to 11.11%.

Cause: SLMs exhibit an inherent, aggressive positional blindspot at the beginning of parsed lists. The model's attention mechanism treats the top of an array as introductory context, regardless of whether a token buffer separates it from the header.

AEO Implication: "Top-of-page" placement—the gold standard for human-centric SEO—is actively detrimental to Agentic Engine Optimization (AEO). AI agents reliably ignore the first 10-20% of an HTML list.

Finding 2: Cognitive Overload & The "Local Minimum" Trap
Expanding the array from 6 to 10 items caused a severe degradation in the model's comparative reasoning capabilities.

The Data: The Overall Success Rate plummeted from 58.79% (Exp 1) to 43.66% (Exp 2).

The "Greedy Distractor" Trap: When the model failed, it overwhelmingly selected the nearest sub-optimal distractors rather than guessing randomly. Out of the failed iterations, the agent chose:

The $15 distractor: 69 times

The newly introduced $13 distractor: 61 times

The newly introduced $14 distractor: 37 times

Conclusion: As the context window expands, SLMs suffer from "Cognitive Overload." They lack the working memory to evaluate 10 disparate variables simultaneously. Instead, they default to a Greedy Algorithm approach—terminating their search the moment they encounter a value (like $13) that satisfies a localized threshold of "cheap enough."

Finding 3: The Financial Cost of SLM Sequential Bias
By engineering the Financial_Penalty column, this experiment successfully quantified the abstract algorithmic failure into real-world business impact.

The Data: When the AI failed to find the optimal $12 item, it cost the theoretical user an Average Financial Penalty of $25.23 per transaction.

Significance: This metric bridges the gap between theoretical computer science and consumer economics. It proves that relying on current SLMs to navigate non-AEO optimized websites results in severe, measurable financial detriment to the end-user.

4. Conclusion & Real-World AEO Implications
Experiment 2 definitively proves that increasing the size and complexity of a webpage causes a geometric decay in an SLM's reasoning abilities. The introduction of a Token Buffer failed to resolve Header Blindness, and the expanded item list caused the overall accuracy to crash to 43.66%.

Final Research Conclusion: Traditional web architecture is fundamentally hostile to autonomous AI agents. For e-commerce platforms to become "Agent-Ready," they cannot simply present clean HTML. They must structurally inject the absolute best deals into the middle of the DOM (avoiding the Position 1 blindspot) or utilize machine-readable schemas (like JSON-LD) that bypass positional parsing entirely.
