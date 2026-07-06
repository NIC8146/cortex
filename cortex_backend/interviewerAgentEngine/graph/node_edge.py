from typing import TypedDict, Literal, Optional
from langgraph.types import interrupt
from langgraph.graph import END
from langchain_core.messages import SystemMessage, AIMessage, HumanMessage

from interviewerAgentEngine.models import frontier_voice_model, test_model, guardrail_model, core_brain_model
from interviewerAgentEngine.prompts import guardrailPrompt, coreBrainPrompt
from .state import ChatState
from interviewerAgentEngine.utils import prepare_string_transcript
from interviewerAgentEngine.tasks import generate_report

######################################[ Nodes ]#####################################

def frontier_node(state: ChatState):
    history = state["transcript"]

    transcript = test_model.invoke(history).content

    return {"transcript": [AIMessage(content=transcript)]}

def user_interaction(state: ChatState):
    user_response = interrupt("useranswer")
    if user_response is None:
        return {"transcript": [SystemMessage(content=user_response)]}
    else:
        return {"transcript": [HumanMessage(content=user_response)]}

def guardrail_node(state: ChatState):

    # structured output schema
    class GuardrailResponse(TypedDict):
        malicious_activity: bool
        user_intent: str
    
    user_input = prepare_string_transcript(state["transcript"][-1])
    

    structured_model = guardrail_model.with_structured_output(GuardrailResponse)
    chain = guardrailPrompt | structured_model
    response = chain.invoke(user_input)

    if response["malicious_activity"] == True:
        return {"transcript": [SystemMessage(content=response["user_intent"])]}


def core_brain_node(state: ChatState):

    class CoreBrainResponse(TypedDict):
        instruction:str
        interviewEnded: bool

    structured_core_brain_model = core_brain_model.with_structured_output(CoreBrainResponse)

    transcript = prepare_string_transcript(state["transcript"])
    chain = coreBrainPrompt | structured_core_brain_model


    response  = chain.invoke({
        "transcript": transcript,
        "candidate_name": state["candidate_name"],
        "skills": state["skills"],
        "role": state["role"],
        "difficulty": state["difficulty"]
    })

    return {"transcript": [SystemMessage(content=response["instruction"])], "interviewEnded": response["interviewEnded"]}

def report_generator_node(state: ChatState, config):

    interview_id = config["configurable"]["thread_id"]

    transcript = prepare_string_transcript(state["transcript"])

    generate_report.delay(transcript, interview_id) # test the celery task, remove this after testing

    


#################################[ conditional edges ]################################

def conditional_for_frontier(state: ChatState) -> Literal["user_interaction", "report_generator_node"]:
    if state["interviewEnded"]:
        return "report_generator_node"
    else:  
        return "user_interaction"