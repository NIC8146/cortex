"""
ASGI config for cortex_interviewer_ai_backend project.

It exposes the ASGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/5.2/howto/deployment/asgi/
"""

import os
import django
######################################################################################
# set up django apps and models (to prevent circular import )
# consumers.py
#  → graph.py
#    → node_edge.py
#      → tasks.py
#        → models.py
#          → userauth.models
#            → django auth
django.setup()
######################################################################################

from channels.routing import ProtocolTypeRouter, URLRouter
from django.core.asgi import get_asgi_application
from channels.auth import AuthMiddlewareStack
import interviewer.routing


os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'cortex_interviewer_ai_backend.settings')

django_asgi_app = get_asgi_application()

application = ProtocolTypeRouter({
    "http": django_asgi_app,
    "websocket": AuthMiddlewareStack(
        URLRouter(
            interviewer.routing.websocket_urlpatterns
        )
    ),
})