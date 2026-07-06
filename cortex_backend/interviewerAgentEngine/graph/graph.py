from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.sqlite import SqliteSaver
import sqlite3
from cortex_interviewer_ai_backend import settings
import os

from .node_edge import *

conn = sqlite3.connect(database=os.path.join(settings.BASE_DIR, 'db.sqlite3'), check_same_thread=False)
checkpointer = SqliteSaver(conn=conn)

graph = StateGraph(ChatState)

graph.add_node("frontier_node", frontier_node)
graph.add_node("user_interaction", user_interaction)
graph.add_node("guardrail_node", guardrail_node)
graph.add_node("core_brain_node", core_brain_node)
graph.add_node("report_generator_node", report_generator_node)


graph.add_edge(START, "frontier_node")
graph.add_conditional_edges("frontier_node", conditional_for_frontier)
graph.add_edge("user_interaction", "guardrail_node")
graph.add_edge("guardrail_node", "core_brain_node")
graph.add_edge("core_brain_node", "frontier_node")
graph.add_edge("report_generator_node", END)

bot =  graph.compile(checkpointer=checkpointer)