from typing import TypedDict, Literal, Annotated
from langgraph.graph.message import add_messages
from langchain_core.messages import BaseMessage, SystemMessage

from interviewerAgentEngine.prompts import frontierPrompt

class ChatState(TypedDict):
    transcript: Annotated[list[BaseMessage], add_messages]
    interviewEnded: bool
    ReportGenerated: bool

    # interview info
    candidate_name: str
    role: str
    difficulty: Literal["easy", "medium", "hard"]
    skills: list[str]

async def prepare_interviewer_initial_state(interview_id, candidate_name: str, skills: list, role: str, difficulty: Literal["easy", "medium", "hard"]) -> ChatState:

    config={"run_name":"System prompt generation", "tags": ["system_prompt", "prompt_generation"], "metadata": { "interview_id": interview_id }}

    system_prompt = await frontierPrompt.ainvoke({
        "candidate_name": candidate_name,
        "skills": skills,
        "role": role,
        "difficulty": difficulty
    }, config=config)


    initial_state = {
        "transcript" : [SystemMessage(content=system_prompt.text)],
        "interviewEnded" : False,
        "ReportGenerated" : False,
        "guardrail_response" : "continue",

        "candidate_name": candidate_name,
        "role": role,
        "difficulty": difficulty,
        "skills": skills
    }
    
    return initial_state
    