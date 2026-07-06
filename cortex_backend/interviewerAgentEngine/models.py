from langchain_openai import ChatOpenAI

frontier_voice_model = ChatOpenAI(
    model="gpt-audio-mini-2025-12-15",
    temperature=0,
    max_completion_tokens=500,
    model_kwargs={
        "modalities": ["text", "audio"],
        "audio": {"voice": "alloy", "format": "wav"},
    },
)

test_model = ChatOpenAI(
    model="gpt-4.1-nano",
    temperature=0.8,
)

guardrail_model = ChatOpenAI(
    model="gpt-4.1-nano",
    temperature=0,
)

core_brain_model = ChatOpenAI(
    model="gpt-4o-mini",
    temperature=0.8,
)

report_generator_model = ChatOpenAI(
    model="gpt-4o-mini",
    temperature=0,
)
