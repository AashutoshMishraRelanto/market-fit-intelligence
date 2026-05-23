from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

from query_expander import expand_queries
from scraper import collect_evidence
from guardrails import filter_evidence
from analyzer import analyze_idea
from chat_agent import generate_chat_response

from auth import register_user, login_user, AuthRequest

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalyzeRequest(BaseModel):
    idea: str

class ChatRequest(BaseModel):
    question: str
    report: dict

@app.post("/register")
def register(req: AuthRequest):
    return register_user(req)

@app.post("/login")
def login(req: AuthRequest):
    return login_user(req)

@app.post("/analyze")
def analyze(request: AnalyzeRequest):
    idea = request.idea
    expanded_queries = expand_queries(idea)
    raw_evidence = collect_evidence(expanded_queries)
    cleaned_evidence = filter_evidence(raw_evidence)
    analysis = analyze_idea(idea, cleaned_evidence)
    
    return {
        "idea": idea,
        "expanded_queries": expanded_queries,
        **analysis
    }

@app.post("/chat")
def chat(request: ChatRequest):
    answer = generate_chat_response(request.question, request.report)
    return {"answer": answer}
