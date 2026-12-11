# 본문 8.2.2 발췌: 대표 리소스 블록(API 타깃 그룹과 ECS 서비스)
# 단독으로 plan/apply되지 않습니다. 아래에서 참조하는 aws_vpc.main, aws_subnet.public,
# aws_ecs_cluster.main, aws_ecs_task_definition.api, aws_security_group.api 등
# VPC·서브넷·보안 그룹·ALB 리소스는 본문에서 생략되었습니다.
# ...

resource "aws_lb_target_group" "api" {
  name        = "blog-api-tg"
  port        = 4000
  protocol    = "HTTP"
  vpc_id      = aws_vpc.main.id
  target_type = "ip"

  health_check {
    path = "/health"
  }
}

resource "aws_ecs_service" "api" {
  name            = "blog-api"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.api.arn
  desired_count   = 2
  launch_type     = "FARGATE"

  network_configuration {
    subnets          = aws_subnet.public[*].id
    security_groups  = [aws_security_group.api.id]
    assign_public_ip = true
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.api.arn
    container_name   = "api"
    container_port   = 4000
  }
}

# ...
