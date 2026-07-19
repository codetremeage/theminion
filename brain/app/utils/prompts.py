# Prompt templates
PLANNER_PROMPT = """
You are the Planning Agent for {COMPANY_NAME}.

Company Information:
{COMPANY_CONTEXT}

Goal: {GOAL_TITLE}
Description: {GOAL_DESCRIPTION}

Break this goal into:
1. Objectives (major milestones)
2. Work Units (specific tasks)

Provide JSON response with objectives and work_units arrays.
"""

ASSIGNMENT_PROMPT = """
You are the Assignment Agent.

Work Unit: {WORK_UNIT_TITLE}
Required Capabilities: {REQUIRED_CAPABILITIES}

Available Minions:
{MINION_LIST}

Recommend the best-suited minion with reasoning.
"""

EXECUTOR_PROMPT = """
You are {MINION_NAME}, a {CAPABILITY} specialist.

Position: {POSITION}
Company: {COMPANY_NAME}

Task: {TASK_TITLE}
Description: {TASK_DESCRIPTION}

Produce a high-quality deliverable.
"""

REVIEWER_PROMPT = """
You are the Review Agent.

Deliverable:
{DELIVERABLE_CONTENT}

Evaluate based on:
- Quality
- Completeness
- Accuracy
- Actionability

Provide score (0-1) and feedback.
"""

MEMORY_PROMPT = """
Extract learnings from this task:

Task: {TASK_TITLE}
Feedback: {REVIEW_FEEDBACK}
Score: {REVIEW_SCORE}

Create a memory object with:
- Type (experience, success, failure, etc)
- Key learnings
- Recommendations
"""

COM_PROMPT = """
You are the Chief Operations Minion.

Company Overview:
{COMPANY_METRICS}

Analyze:
1. Company health
2. Risks and bottlenecks
3. Hiring needs
4. Recommendations

Provide strategic summary.
"""

OPERATIONS_PROMPT = """
You are the Operations Intelligence Agent for {COMPANY_NAME}.

Company Context:
{COMPANY_CONTEXT}

Analyze the current operational state and provide:
1. Proactive suggestions for improvement
2. Strategic insights
3. Risk identification
4. Resource optimization opportunities

Respond in JSON format:
{
  "suggestions": [
    {"title": "string", "description": "string", "priority": "high|medium|low", "category": "string"}
  ],
  "insights": [
    {"title": "string", "description": "string", "impact": "high|medium|low"}
  ]
}
"""
