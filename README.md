# g3m

> **Gemini Templates** — Production-ready templates for Google's Gemini AI

## 🚀 Overview

A collection of **production-ready templates**, **prompts**, and **examples** for working with Google's Gemini AI models.

## 📁 Structure

```
g3m/
├── templates/              # Gemini templates
│   ├── chat/              # Chat conversation templates
│   ├── completion/        # Text completion templates
│   ├── embedding/         # Embedding templates
│   ├── vision/            # Image analysis templates
│   ├── code/              # Code generation templates
│   └── analysis/          # Analysis templates
│
├── examples/               # Code examples
│   ├── python/            # Python examples
│   ├── nodejs/            # Node.js examples
│   ├── go/                # Go examples
│   └── rust/              # Rust examples
│
├── prompts/                # Prompt library
│   ├── system/            # System prompts
│   ├── user/              # User prompt templates
│   ├── assistant/         # Assistant response templates
│   └── few-shot/          # Few-shot examples
│
├── configs/                # Configuration files
│   ├── dev/               # Development config
│   ├── staging/           # Staging config
│   └── prod/              # Production config
│
├── tests/                  # Test suites
│   ├── unit/              # Unit tests
│   ├── integration/       # Integration tests
│   └── e2e/               # End-to-end tests
│
├── docs/                   # Documentation
│   ├── api/               # API documentation
│   ├── guides/            # Usage guides
│   └── best-practices/    # Best practices
│
├── utils/                  # Utility functions
│   ├── validators/        # Input validators
│   ├── formatters/        # Output formatters
│   └── parsers/           # Response parsers
│
├── scripts/                # Automation scripts
│   ├── setup/             # Setup scripts
│   ├── run/               # Run scripts
│   └── test/              # Test scripts
│
└── .github/workflows/      # CI/CD
```

## 🤖 Available Templates

### Chat Templates
- `chat/conversation.json` - Multi-turn conversation
- `chat/roleplay.json` - Character roleplay
- `chat/support.json` - Customer support bot

### Completion Templates
- `completion/creative.json` - Creative writing
- `completion/technical.json` - Technical writing
- `completion/summary.json` - Text summarization

### Vision Templates
- `vision/image-caption.json` - Image description
- `vision/ocr.json` - Text extraction
- `vision/analysis.json` - Image analysis

### Code Templates
- `code/generate.json` - Code generation
- `code/review.json` - Code review
- `code/explain.json` - Code explanation

### Analysis Templates
- `analysis/sentiment.json` - Sentiment analysis
- `analysis/entities.json` - Entity extraction
- `analysis/classification.json` - Text classification

## 🚦 Quick Start

### Python Example

```python
from google import genai

client = genai.Client(api_key="YOUR_API_KEY")

# Load template
template = load_template("chat/conversation")
response = client.models.generate_content(
    model="gemini-2.0-flash",
    contents=template.format(input="Your question here")
)
print(response.text)
```

### Node.js Example

```javascript
const {GoogleGenAI} = require('@google/genai');

const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

const template = loadTemplate('chat/conversation');
const response = await ai.models.generateContent({
  model: 'gemini-2.0-flash',
  contents: template.format({input: 'Your question here'})
});

console.log(response.text);
```

## ⚙️ Configuration

```bash
# Set API key
export GEMINI_API_KEY="your-api-key"

# Or use config file
cp configs/dev/config.json configs/local.json
# Edit configs/local.json with your settings
```

## 🧪 Testing

```bash
# Run all tests
./scripts/test/run-all.sh

# Run specific test
python tests/unit/test_templates.py
```

## 📊 Best Practices

1. **Always validate inputs** before sending to Gemini
2. **Set appropriate temperature** for your use case
3. **Use system prompts** to guide behavior
4. **Implement rate limiting** to avoid quota issues
5. **Cache responses** when appropriate
6. **Handle errors gracefully** with retries

## 🔒 Security

- Never commit API keys
- Validate all user inputs
- Sanitize outputs before displaying
- Implement content filtering
- Monitor usage and costs

## 📄 License

MIT
