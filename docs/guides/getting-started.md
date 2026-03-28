# Getting Started with g3m

## Prerequisites

1. **Google AI Studio Account**: Sign up at https://aistudio.google.com
2. **API Key**: Get your key from https://makersuite.google.com/app/apikey
3. **Python 3.10+** or **Node.js 18+**

## Installation

### Python

```bash
pip install google-genai
export GEMINI_API_KEY="your-api-key"
```

### Node.js

```bash
npm install @google/genai
export GEMINI_API_KEY="your-api-key"
```

## Quick Start

### Using a Template

```python
from g3m import GeminiChat

chat = GeminiChat()
response = chat.chat("Hello!", template="chat/conversation")
print(response)
```

### Creating a Custom Template

1. Copy an existing template:
   ```bash
   cp templates/chat/conversation.json templates/chat/my-template.json
   ```

2. Edit the template:
   ```json
   {
     "name": "my-template",
     "system_instruction": "Your custom instructions...",
     "config": {...}
   }
   ```

3. Use it:
   ```python
   chat.chat("Message", template="chat/my-template")
   ```

## Available Templates

| Template | Use Case |
|----------|----------|
| `chat/conversation` | General chat |
| `chat/support` | Customer support |
| `completion/creative` | Creative writing |
| `completion/summary` | Summarization |
| `code/generate` | Code generation |
| `code/review` | Code review |
| `vision/image-caption` | Image description |
| `analysis/sentiment` | Sentiment analysis |

## Next Steps

- Explore [API Documentation](../api/)
- Read [Best Practices](../best-practices/)
- Check [Examples](../../examples/)
