from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import plan, assign, execute, learn, negotiate

app = FastAPI(
    title="THE MINION Brain Service",
    description="AI reasoning engine for THE MINION",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(plan.router, prefix="/brain", tags=["planning"])
app.include_router(assign.router, prefix="/brain", tags=["assignment"])
app.include_router(execute.router, prefix="/brain", tags=["execution"])
app.include_router(learn.router, prefix="/brain", tags=["learning"])
app.include_router(negotiate.router, prefix="/brain", tags=["negotiation"])

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "brain"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
