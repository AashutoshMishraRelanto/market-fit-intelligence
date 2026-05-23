import os
from dotenv import load_dotenv
from tavily import TavilyClient

load_dotenv()

def search_tavily(query: str, category: str):
    api_key = os.environ.get("TAVILY_API_KEY")
    if api_key and api_key != "your_api_key_here":
        try:
            client = TavilyClient(api_key=api_key)
            response = client.search(query=query, search_depth="basic", max_results=2)
            results = []
            for r in response.get("results", []):
                results.append({
                    "title": r.get("title", f"Result for {query}"),
                    "url": r.get("url", f"https://example.com/search?q={query.replace(' ', '+')}"),
                    "content": r.get("content", ""),
                    "source": category.replace('_queries', '')
                })
            return results
        except Exception as e:
            print("Tavily search failed:", e)
    
    # Mock fallback for hackathon if API key is missing
    return [
        {
            "title": f"Top Insight: {query}",
            "url": f"https://example.com/insights?q={query.replace(' ', '+')}",
            "content": f"We found some interesting insights about {query}. Users are mentioning various pros and cons.",
            "source": category.replace('_queries', '')
        }
    ]

def collect_evidence(queries: dict):
    evidence = []
    for category, query_list in queries.items():
        for q in query_list:
            results = search_tavily(q, category)
            evidence.extend(results)
    return evidence
