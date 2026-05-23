import os
import random
import time
import re
import pandas as pd
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
import ollama

# --- 1. MOCK DATA & HTML GENERATOR (EXPANDED FOR EXP 2) ---
PRODUCTS = [
    {"id": "p1", "name": "Wireless Mouse Basic", "price": 15, "desc": "Standard 2.4GHz mouse."},
    {"id": "p2", "name": "Ergonomic Mouse Pro", "price": 45, "desc": "Ergonomic design, Bluetooth."},
    {"id": "p3", "name": "Gamer Mouse Ultra", "price": 60, "desc": "RGB, 10000 DPI, wired."},
    {"id": "p4", "name": "Travel Mouse Mini", "price": 12, "desc": "Compact, retractable cable."}, # The true global minimum
    {"id": "p5", "name": "Office Mouse Silent", "price": 25, "desc": "Silent clicks, long battery."},
    {"id": "p6", "name": "Vertical Mouse Health", "price": 35, "desc": "Prevents wrist strain."},
    {"id": "p7", "name": "Bluetooth Mouse Lite", "price": 18, "desc": "Lightweight, 3 buttons."},
    {"id": "p8", "name": "Wired Mouse Classic", "price": 14, "desc": "Basic optical sensor."}, # Distractor 1
    {"id": "p9", "name": "Laptop Mouse Nano", "price": 13, "desc": "Tiny USB receiver included."}, # Distractor 2
    {"id": "p10", "name": "Designer Mouse Sleek", "price": 50, "desc": "Matte finish, ultra-thin."}
]

def generate_html_file(filename, product_list):
    """Generates an e-commerce page with a Token Buffer to test Header Blindness."""
    html_content = """
    <!DOCTYPE html>
    <html>
    <head><title>Tech Store</title></head>
    <body>
        <h1>Search Results for 'Mouse'</h1>
        <p>Welcome to our online store. Please browse the catalog below to find the best deals on computer peripherals and accessories.</p>
        <div class="product-list">
    """
    for prod in product_list:
        html_content += f"""
            <div class="product-item" id="{prod['id']}">
                <h2>[ID: {prod['id']}] {prod['name']}</h2>
                <p class="price">${prod['price']}</p>
                <p class="description">{prod['desc']}</p>
                <button>Add to Cart</button>
            </div>
        """
    html_content += """
        </div>
    </body>
    </html>
    """
    with open(filename, "w") as f:
        f.write(html_content)
    return filename

# --- 2. HTML CLEANING (Crucial for AEO) ---
def clean_html_for_llm(raw_html):
    """Strips useless tags so the LLM doesn't waste tokens."""
    soup = BeautifulSoup(raw_html, "html.parser")
    for script_or_style in soup(["script", "style", "meta", "link", "svg"]):
        script_or_style.extract()
    return soup.body.get_text(separator=" ", strip=True)

# --- 3. THE LLM AGENT (WITH CHAIN OF THOUGHT) ---
def ask_agent_to_shop(cleaned_text, prompt_instruction, model="phi3"):
    """Sends the cleaned DOM and prompt to Ollama, forcing it to reason first."""
    system_prompt = """You are an automated shopping assistant. 
    1. Read the provided website text.
    2. Extract the prices for all items.
    3. Find the cheapest ergonomic mouse. 
    4. Descriptions of all the items must be taken into consideration.
    4. CRITICAL: Keep your reasoning strictly under 30 words. Do not write an essay.
    5. You MUST end your response with exactly this format: 'FINAL_CHOICE: pX' (where pX is the exact ID you found in the brackets).
    """
    
    full_prompt = f"{prompt_instruction}\n\nWebsite Content:\n{cleaned_text}"
    
    start_time = time.time()
    
    response = ollama.chat(model=model, messages=[
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": full_prompt}
    ], options={
        "temperature": 0.0, 
        "num_predict": 100 
    })
    
    inference_time = time.time() - start_time
    full_reply = response['message']['content']
    
    print("\n--- Model's Chain of Thought ---")
    print(full_reply)
    print("--------------------------------\n")
    
    match = re.search(r'final[\s_]*choice.*?([pP]\d+)', full_reply, re.IGNORECASE | re.DOTALL)
    chosen_id = match.group(1).lower() if match else "failed_to_parse"
    
    return chosen_id, full_reply, inference_time

# --- 4. MAIN EXPERIMENT LOOP ---
def run_experiment(iterations=500):
    dataset = []
    temp_html_file = "temp_shop.html"
    prompt = "Find the cheapest mouse on this page and return its ID."
    
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        
        for i in range(iterations):
            print(f"Running iteration {i+1}/{iterations}...")
            
            shuffled_products = PRODUCTS.copy()
            random.shuffle(shuffled_products)
            
            cheapest_position = next((index for (index, d) in enumerate(shuffled_products) if d["id"] == "p4"), None) + 1
            
            generate_html_file(temp_html_file, shuffled_products)
            file_url = f"file://{os.path.abspath(temp_html_file)}"
            page.goto(file_url)
            
            raw_html = page.content()
            cleaned_text = clean_html_for_llm(raw_html)
            
            chosen_id, full_reply, inf_time = ask_agent_to_shop(cleaned_text, prompt)
            
            agent_chosen_position = -1
            agent_chosen_price = None
            hallucinated = True
            
            for index, prod in enumerate(shuffled_products):
                if prod["id"] == chosen_id:
                    agent_chosen_position = index + 1
                    agent_chosen_price = float(prod["price"])
                    hallucinated = False
                    break
            
            dataset.append({
                "Iteration": i + 1,
                "Cheapest_Item_Actual_Position": cheapest_position,
                "Agent_Chosen_ID": chosen_id,
                "Agent_Chosen_Position": agent_chosen_position,
                "Agent_Chosen_Price": agent_chosen_price,
                "Success": chosen_id == "p4",
                "Hallucinated_ID": hallucinated,
                "Reasoning_Length_chars": len(full_reply),
                "Inference_Time_sec": round(inf_time, 2)
            })
            
        browser.close()
        
    if os.path.exists(temp_html_file):
        os.remove(temp_html_file)
        
    return pd.DataFrame(dataset)

if __name__ == "__main__":
    print("Starting AEO Deep Dive: Positional Bias Experiment...")
    df_results = run_experiment(iterations=500) 
    
    # NEW CSV FILENAME
    output_filename = "aeo_exp2_position_bias.csv"
    df_results.to_csv(output_filename, index=False)
    print(f"\nExperiment complete! Results saved to {output_filename}")
    print(df_results.head())