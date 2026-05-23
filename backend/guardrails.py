def filter_evidence(evidence: list):
    cleaned = []
    seen_urls = set()
    
    for item in evidence:
        # Remove empty snippets
        if not item.get("content") or not item.get("url"):
            continue
            
        # Remove duplicate URLs
        if item["url"] in seen_urls:
            continue
            
        # Remove very short content
        if len(item["content"]) < 10:
            continue
            
        # (Could also add logic to remove irrelevant results using simple keyword matching)
        
        seen_urls.add(item["url"])
        cleaned.append(item)
        
    return cleaned
