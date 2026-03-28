#!/usr/bin/env python3
"""Gemini Chat Example using templates"""

import json
import os
from pathlib import Path
from google import genai
from google.genai import types

class GeminiChat:
    def __init__(self, api_key: str = None):
        self.api_key = api_key or os.getenv("GEMINI_API_KEY")
        if not self.api_key:
            raise ValueError("GEMINI_API_KEY not set")
        self.client = genai.Client(api_key=self.api_key)
        self.templates_dir = Path(__file__).parent.parent.parent / "templates"
    
    def load_template(self, name: str) -> dict:
        """Load a template by name"""
        template_path = self.templates_dir / f"{name}.json"
        with open(template_path) as f:
            return json.load(f)
    
    def chat(self, message: str, template: str = "chat/conversation") -> str:
        """Send a chat message using template"""
        tmpl = self.load_template(template)
        
        # Format template with message
        content = tmpl["messages"][0]["content"].replace("{{input}}", message)
        
        response = self.client.models.generate_content(
            model=tmpl["model"],
            contents=content,
            config=types.GenerateContentConfig(
                temperature=tmpl["config"]["temperature"],
                top_p=tmpl["config"]["top_p"],
                top_k=tmpl["config"]["top_k"],
                max_output_tokens=tmpl["config"]["max_output_tokens"],
                system_instruction=tmpl["system_instruction"]
            )
        )
        return response.text

if __name__ == "__main__":
    chat = GeminiChat()
    response = chat.chat("Hello! What can you help me with?")
    print(response)
