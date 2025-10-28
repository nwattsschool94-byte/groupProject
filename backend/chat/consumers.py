import json
from channels.generic.websocket import AsyncWebsocketConsumer

class VideoChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.accept()

    async def disconnect(self, close_code):
        pass

    async def receive(self, text_data):
        data = json.loads(text_data)
        # Broadcast signaling messages to other clients
        await self.channel_layer.group_send(
            "video_chat_room",
            {
                "type": "signal_message",
                "message": data
            }
        )

    async def signal_message(self, event):
        await self.send(text_data=json.dumps(event["message"]))
