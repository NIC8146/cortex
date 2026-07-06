import json
from channels.generic.websocket import AsyncWebsocketConsumer
import datetime
from django.utils import timezone
from asgiref.sync import sync_to_async
from interviewerAgentEngine.graph.graph import bot
from interviewerAgentEngine.graph.state import prepare_interviewer_initial_state
from langgraph.types import Command

from .models import Interview, InterviewTranscripts
from utils.socket_response import socket_success_response, socket_error_response
from .exceptions import AlreadyCompleted
import time

class MyConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        try:  
            self.interview_id = self.scope["url_route"]["kwargs"]["pk"]
            self.config = {"run_name": f"Interview flow {self.interview_id}","configurable": {"thread_id": self.interview_id}}

            interview = await sync_to_async(Interview.objects.get)(id=self.interview_id) # Fetch the interview object asynchronously, return error if interview does not exist and dont let start the interview session
            
            if interview.started:
                raise Exception("interview has already been completed.")

            self.room_name = "some_room"
            self.room_group_name = f"group-{self.interview_id}"
            await self.channel_layer.group_add(
                self.room_group_name,
                self.channel_name
            )

            await self.accept()
        except Exception as e:
            await self.close()

#############################################################################################################
        

    async def receive(self, text_data=None, bytes_data=None):
        try:
            data = json.loads(text_data)
            if data.get("command") == "start":
                # Access related fields asynchronously
                interview = await sync_to_async(
                    lambda: Interview.objects.select_related("user", "role")
                    .prefetch_related("skills")
                    .get(id=self.interview_id)
                )()
                if not interview.started:

                    interview.started = True
                    await sync_to_async(interview.save)()

                    candidate_name = interview.user.first_name
                    skills = [s.skill_name for s in interview.skills.all()]
                    role = interview.role.name
                    difficulty = interview.difficulty_level

                    initial_state = await prepare_interviewer_initial_state(
                        interview_id = self.interview_id,
                        candidate_name=candidate_name,
                        skills=skills,
                        role=role,
                        difficulty=difficulty
                    )
                    config = self.config | {"tags" : ["start", "interview"], "metadata": { "interview_id": self.interview_id }}
                    aimessage = bot.invoke(initial_state, config=config)["transcript"][-1].content
                    await sync_to_async(InterviewTranscripts.objects.create)(interview=interview, message=aimessage, sender="AiInterviewer")

                    state = bot.get_state(self.config).values

                    await self.send(
                        text_data=socket_success_response(data={"ai_message":aimessage, "interviewEnded": state["interviewEnded"]})
                    )
                else:
                    error = {"interview_id" : self.interview_id, "discription" : "interview start command received but interview has already been started."}
                    await self.send(text_data=socket_error_response(message="Interview has already been started.", error=error))
            else:

                interview = await sync_to_async(Interview.objects.get)(id=self.interview_id)

                if data["res"] == "":
                    message = "..."
                    userResponse = "user stayed silent"
                else:
                    message = data["res"]
                    userResponse = data["res"]

                await sync_to_async(InterviewTranscripts.objects.create)(interview=interview, message=message, sender="User")
                
                config = self.config | {"tags" : ["user_response", "interview"], "metadata": { "interview_id": self.interview_id }}
                response = bot.invoke(Command(resume=userResponse), config=config)
                aimessage = response["transcript"][-1].content
                await sync_to_async(InterviewTranscripts.objects.create)(interview=interview, message=aimessage, sender="AiInterviewer")
                
                interview_ended = response['interviewEnded']

                await self.send(
                    text_data=socket_success_response(data={"ai_message":aimessage, "interviewEnded": interview_ended})
                )
                if interview_ended:
                    created_at = interview.time # fetch created time
                    current_time = datetime.datetime.now() # get current time
                    created_at_dt = datetime.datetime.combine(datetime.date.today(), created_at) #  prepare created at

                    duration = current_time - created_at_dt # calculate duration

                    await sync_to_async(Interview.objects.filter(id=self.interview_id).update)(duration=datetime.timedelta(seconds=duration.seconds),completed=True)
                    await self.close()

        except json.JSONDecodeError:
            await self.send(text_data=socket_error_response(message="Error", error=None))

    async def disconnect(self, close_code):
        # Called when the socket closesse
        pass
