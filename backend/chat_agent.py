import os
import json
import re
import random
from dotenv import load_dotenv

load_dotenv()

def generate_chat_response(question: str, report: dict) -> str:
    api_key = os.environ.get("OPENAI_API_KEY")
    if api_key and api_key != "your_api_key_here":
        try:
            from openai import OpenAI
            client = OpenAI(api_key=api_key)
            prompt = f"""
            You are a Market Fit Intelligence Advisor. 
            Answer the user's question using ONLY the provided report data.
            If the answer is not in the report, say "I cannot answer that based on the current report."
            
            User Question: {question}
            
            Report Data:
            {json.dumps(report, indent=2)}
            """
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}]
            )
            return response.choices[0].message.content
        except Exception as e:
            print("Chat API failed:", e)

    # Smarter Rule-Based Fallback Logic
    q = question.lower()
    
    # Greetings
    if re.search(r'\b(hi|hello|hey|greetings|morning|afternoon)\b', q):
        return random.choice([
            "Hello! I'm your AI Market Advisor. I've analyzed your report. What would you like to know?",
            "Hi there! Ask me anything about the pain points, competitors, or pricing in this report."
        ])
    
    # Pain points
    if re.search(r'(pain|problem|struggle|issue|hard|difficult|complain)', q):
        pts = "\n- ".join(report.get("pain_points", []))
        return f"Based on my analysis, the main pain points users are facing are:\n- {pts}\n\nAddressing these will give you a massive competitive edge."
        
    # Competitors
    if re.search(r'(competitor|alternative|others|competition|who else|vs)', q):
        comps = report.get("competitors", [])
        if not comps:
            return "I couldn't find any direct competitors in the report. You might have a blue ocean!"
        res = "Here are the main competitors we identified in the market:\n"
        for c in comps:
            res += f"- **{c['name']}**: Known for {c['strength']}, but struggles with {c['weakness']}.\n"
        return res
        
    # Pricing
    if re.search(r'(price|pricing|cost|charge|money|revenue|monetize|subscription)', q):
        p = report.get("pricing", {})
        return f"The market average is around **{p.get('average_market_price')}**. Given the competitive landscape, a **{p.get('recommended_strategy')}** strategy looks like your best bet to capture initial users."
        
    # Score/Verdict/Build
    if re.search(r'(score|verdict|build|good idea|potential|worth it|should i|opportunity)', q):
        score = report.get('opportunity_score', 0)
        advice = "This is highly promising, I'd say go for it!" if score > 70 else "You might want to iterate on your core value proposition."
        return f"Your opportunity score is **{score}/100** and the verdict is '{report.get('verdict')}'. {advice}"
               
    # Feature Gaps
    if re.search(r'(feature|gap|missing|lack|build next|roadmap)', q):
        gaps = "\n- ".join(report.get("feature_gaps", []))
        return f"The biggest feature gaps in the market right now are:\n- {gaps}\n\nBuilding these into your MVP could help you capture the market faster."
        
    # Evidence / Generic
    if re.search(r'(evidence|proof|source|user|saying|feedback|reddit)', q):
        ev = report.get("evidence", [])
        if ev:
            snippet = ev[0].get('snippet', '')
            return f"Well, users are definitely talking about this. For example, one source specifically mentioned: \n\n> '{snippet}'"
            
    # Default Fallback
    return "That's an interesting question! Based on the current report, I can give you deep insights into competitors, pricing, pain points, or feature gaps. Which area should we dive into?"
