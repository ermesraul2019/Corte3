resource "aws_lambda_function" "user_register" {
  filename         = "register.zip"
  function_name    = "register-lambda"
  handler          = "register.handler"
  runtime          = "javascript"
  role             = aws_iam_role.lambda_exec_role.arn
  source_code_hash = filebase64sha256("register.zip")
  environment {
    variables = {
      USERS_TABLE    = aws_dynamodb_table.users.name
      USER_POOL_ID   = aws_cognito_user_pool.main.id
      USER_CLIENT_ID = aws_cognito_user_pool_client.main.id
      SQS_URL = aws_sqs_queue.create_request_url.id
    }
  }
}

resource "aws_lambda_function" "user_confirme" {
  filename         = "confirme.zip"
  function_name    = "confirme-lambda"
  handler          = "confirme.handler"
  runtime          = "javascript"
  role             = aws_iam_role.lambda_exec_role.arn
  source_code_hash = filebase64sha256("confirme.zip")
  environment {
    variables = {
      USERS_TABLE    = aws_dynamodb_table.users.name
      USER_POOL_ID   = aws_cognito_user_pool.main.id
      USER_CLIENT_ID = aws_cognito_user_pool_client.main.id
    }
  }
}