def expand_queries(idea: str):
    return {
        "competitor_queries": [
            f"{idea} competitors",
            f"best alternatives to {idea}"
        ],
        "reddit_queries": [
            f"{idea} complaints reddit",
            f"{idea} problems reddit"
        ],
        "pricing_queries": [
            f"{idea} pricing",
            f"{idea} subscription cost"
        ],
        "review_queries": [
            f"{idea} reviews",
            f"{idea} user feedback"
        ]
    }
