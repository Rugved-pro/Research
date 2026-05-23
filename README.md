# Agentic Engine Optimization (AEO): Empirical Analysis of Positional Bias, Header Blindness, and Cognitive Overload in Small Language Model DOM Parsing

This repository contains the experimental pipeline, datasets, and analysis scripts for our empirical research into how Small Language Models (SLMs) navigate and parse web Document Object Models (DOMs) during autonomous tasks. 

As autonomous AI agents increasingly mediate e-commerce transactions, traditional Search Engine Optimization (SEO)—which optimizes for human visual mechanics—triggers severe algorithmic biases in AI systems. This study formalizes **Agentic Engine Optimization (AEO)**: the practice of structuring web interfaces specifically to optimize sequential token parsing and attention allocation for autonomous agents.

---

## 🚀 Research Overview & Key Discoveries

We conducted two controlled behavioral experiments across **1,000 total iterations** utilizing Microsoft’s `phi3-mini` (3.8B parameters) operating locally to isolate two critical machine-learning biases:

### 1. Header Blindness
When vital target data is placed at the absolute top of an HTML list (Position 1—the gold standard for human SEO), the model's attention mechanism groups it with the preceding structural headers (`<h1>`, `<p>`). This causes the agent to "read past" the item, resulting in an algorithmic blindspot. 
* **The Failure:** In Experiment 1, the target had a mere **7.95% success rate** at Position 1. 
* **The Token Buffer Paradox:** Injecting a semantic text block to push data away from the header in Experiment 2 worsened the bias, collapsing the Position 1 success rate to a catastrophic **1.92%**.

### 2. The Local Minimum Trap & Cognitive Overload
When tasked with finding a global minimum price ($12), the model exhibits greedy-algorithm tendencies. It anchors on early-encountered sub-optimal distractors ($13, $14, $15) and terminates its search prematurely. Expanding the comparative list from 6 to 10 items induces **Cognitive Overload**, dropping overall task success from **58.79%** down to **43.66%**.

### 3. Financial Penalty Quantification
Using programmatic data engineering, we introduced a *Financial Penalty* metric to translate abstract attention decay into concrete consumer economic impact. Non-AEO compliant layouts cost the automated end-user an average hidden penalty of **$21.37** (Exp 1) and **$25.23** (Exp 2) per transaction.

---

## 📊 Experimental Data Summary

| Core Performance Metric | Experiment 1 (Baseline) | Experiment 2 (Stress Test) |
| :--- | :---: | :---: |
| **Comparative Array Size** | 6 Products | 10 Products |
| **Semantic Token Buffer** | None | Present |
| **Overall Agent Success Rate** | **58.79%** | **43.66%** |
| **Position 1 Success (Top of Page)** | **7.95%** | **1.92%** |
| **Position 2 Success** | 44.44% | 11.11% |
| **Average Financial Penalty ($)** | **$21.37** | **$25.23** |
| **Hallucination Rate** | Low | Elevated |

---

## 🛠️ System Architecture & Tech Stack

The experimental data pipeline is built entirely in Python and local execution frameworks to ensure complete environmental control and **100% deterministic reproducibility**:
