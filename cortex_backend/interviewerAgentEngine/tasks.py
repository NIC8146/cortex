from typing import TypedDict
from cortex_interviewer_ai_backend.celery import app
from interviewerAgentEngine.models import report_generator_model
from interviewerAgentEngine.prompts import reportGeneratorPrompt
from interviewer.models import Interview
from langsmith import traceable

@app.task
def generate_report(transcript, interview_id):


    class ReportGenerationState(TypedDict):

        domainKnowledgeRating: int
        domainKnowledgeFeedback: str

        problemSolvingRating: int
        problemSolvingFeedback: str

        communicationRating: int
        communicationFeedback: str

        reasoning_score : int

        accuracyRating : int

        overallFeedback: str

    @traceable(name=f"report generator {interview_id}",tage=["report_generation"] , metadata={ "interview_id": interview_id })   
    def run():
        model_with_structured_output = report_generator_model.with_structured_output(ReportGenerationState)
        chain = reportGeneratorPrompt | model_with_structured_output

        config = {"tage" : ["report_generation"]}
        report = chain.invoke(transcript, config=config )

        Interview.objects.filter(id=interview_id).update(
            domain_knowledge_rating=report["domainKnowledgeRating"],
            domain_knowledge_feedback=report["domainKnowledgeFeedback"],
            problem_solving_rating=report["problemSolvingRating"],
            problem_solving_feedback=report["problemSolvingFeedback"],
            communication_rating=report["communicationRating"],
            communication_feedback=report["communicationFeedback"],
            reasoning_score=report["reasoning_score"],
            accuracy_rating=report["accuracyRating"],
            feedback=report["overallFeedback"],
            rating=round((
                report["domainKnowledgeRating"]
                + report["problemSolvingRating"]
                + report["communicationRating"]
                + report["accuracyRating"]
            ) / 4),
            report_generated=True,
            completed=True
        )
    run()

    return f"Report for interview id {interview_id} generated successfully"
