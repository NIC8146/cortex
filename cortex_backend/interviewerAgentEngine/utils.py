from langchain_core.messages import SystemMessage, AIMessage, HumanMessage

def prepare_string_transcript(messages: list[SystemMessage | AIMessage | HumanMessage]) -> str:
    """
    Prepares a string transcript from a list of messages.
    Each message is prefixed with the sender (Interviewer or User).
    
    Example output:
        Interviewer: Hello, can you tell me about yourself?
        User: Sure, I am a software engineer with 5 years of experience in Python and JavaScript.
        Interviewer: Great, can you tell me about a challenging project you worked on?
    """
    transcript = ""

    for message in messages:
        if isinstance(message, AIMessage):
            transcript += f"Interviewer : {message.content.replace('\n', ' ')}\n"
        elif isinstance(message,HumanMessage):
            transcript += f"User: {message.content.replace('\n', ' ')}\n"
        else:
            pass

    return transcript