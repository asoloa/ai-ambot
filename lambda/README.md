# Chatbot Lambda Proxy

AWS Lambda function that proxies chatbot requests to OpenAI API, keeping your API key secure on the server side.

## Files

- `index.mjs` - Lambda function code (ES modules format)

## Deployment Instructions

### 1. Create Lambda Function

```bash
# Using AWS CLI
aws lambda create-function \
  --function-name asoloa-chatbot-proxy \
  --runtime nodejs18.x \
  --handler index.handler \
  --zip-file fileb://function.zip \
  --role arn:aws:iam::YOUR_ACCOUNT_ID:role/lambda-basic-execution
```

### 2. Set Environment Variable

```bash
aws lambda update-function-configuration \
  --function-name asoloa-chatbot-proxy \
  --environment Variables={OPENAI_API_KEY=sk-your-api-key}
```

### 3. Create API Gateway

Option A: HTTP API (recommended for simplicity)
```bash
aws apigatewayv2 create-api \
  --name asoloa-chatbot-api \
  --protocol-type HTTP \
  --target arn:aws:lambda:REGION:ACCOUNT_ID:function:asoloa-chatbot-proxy
```

Option B: Use AWS Console
1. Go to API Gateway → Create API → HTTP API
2. Add integration → Lambda → Select your function
3. Configure routes → POST /chat
4. Configure CORS:
   - Allow Origins: https://asoloa.com, https://www.asoloa.com
   - Allow Methods: POST, OPTIONS
   - Allow Headers: Content-Type
5. Deploy to a stage (e.g., "prod")

### 4. Update Chatbot Configuration

In `assets/js/chatbot.js`, update the API endpoint:

```javascript
const CHATBOT_CONFIG = {
  apiEndpoint: 'https://YOUR_API_ID.execute-api.REGION.amazonaws.com/chat',
  // ...
};
```

## Terraform Deployment

If using Terraform, add this to your infrastructure:

```hcl
resource "aws_lambda_function" "chatbot_proxy" {
  filename         = "lambda/chatbot-proxy/function.zip"
  function_name    = "asoloa-chatbot-proxy"
  role            = aws_iam_role.lambda_exec.arn
  handler         = "index.handler"
  runtime         = "nodejs18.x"
  timeout         = 30
  memory_size     = 128

  environment {
    variables = {
      OPENAI_API_KEY = var.openai_api_key
    }
  }
}

resource "aws_apigatewayv2_api" "chatbot" {
  name          = "asoloa-chatbot-api"
  protocol_type = "HTTP"
  
  cors_configuration {
    allow_origins = ["https://asoloa.com", "https://www.asoloa.com"]
    allow_methods = ["POST", "OPTIONS"]
    allow_headers = ["Content-Type"]
    max_age       = 3600
  }
}

resource "aws_apigatewayv2_integration" "chatbot" {
  api_id           = aws_apigatewayv2_api.chatbot.id
  integration_type = "AWS_PROXY"
  integration_uri  = aws_lambda_function.chatbot_proxy.invoke_arn
}

resource "aws_apigatewayv2_route" "chatbot" {
  api_id    = aws_apigatewayv2_api.chatbot.id
  route_key = "POST /chat"
  target    = "integrations/${aws_apigatewayv2_integration.chatbot.id}"
}

resource "aws_apigatewayv2_stage" "chatbot" {
  api_id      = aws_apigatewayv2_api.chatbot.id
  name        = "prod"
  auto_deploy = true
}

resource "aws_lambda_permission" "chatbot" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.chatbot_proxy.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.chatbot.execution_arn}/*/*"
}
```

## Local Testing

You can test the Lambda locally using the AWS SAM CLI:

```bash
cd lambda/chatbot-proxy
sam local invoke --event test-event.json
```

Create `test-event.json`:
```json
{
  "body": "{\"messages\":[{\"role\":\"user\",\"content\":\"What does Sol do?\"}],\"maxTokens\":500}",
  "requestContext": {
    "http": {
      "method": "POST"
    }
  },
  "headers": {
    "origin": "http://localhost:3000"
  }
}
```

## Security Considerations

1. **API Key Storage**: The OpenAI API key is stored as a Lambda environment variable. For enhanced security, consider using AWS Secrets Manager.

2. **Rate Limiting**: Consider adding AWS WAF or API Gateway throttling to prevent abuse.

3. **Cost Control**: The Lambda has a MAX_TOKENS_LIMIT of 1000 to prevent excessive API costs.

4. **CORS**: Only allowed origins can call this API. Update `ALLOWED_ORIGINS` in the Lambda code.
