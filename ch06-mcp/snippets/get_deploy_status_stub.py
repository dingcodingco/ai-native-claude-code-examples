# 본문 6.3.2 발췌: 사내 조회 API가 아직 없을 때 쓰는 고정 문자열 버전
# 단독 실행 파일이 아닙니다. team_tools_server.py의 get_deploy_status 함수를 이 형태로 바꿔
# 등록·호출·진단 흐름을 먼저 확인합니다(mcp 객체와 import, 실행부는 원래 파일 그대로).
@mcp.tool()
def get_deploy_status(service: str) -> str:
    """사내 배포 시스템에서 서비스의 현재 배포 상태를 조회한다."""
    return f"{service}: 최근 배포 v1.4.2, 상태 정상"
